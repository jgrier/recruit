"use server";

import { prisma } from "@/lib/db";
import { sendMatchEmail } from "@/lib/match-email";
import type { SwipeDirection } from "@/lib/types";

interface SwipeResult {
  matched: boolean;
  matchName?: string;
  error?: string;
}

export async function recordSwipe(
  swiperId: string,
  targetId: string,
  direction: SwipeDirection
): Promise<SwipeResult> {
  try {
    // Create the swipe record
    await prisma.swipe.create({
      data: { swiperId, targetId, direction },
    });

    // Only check for match on RIGHT swipe
    if (direction === "RIGHT") {
      const reverseSwipe = await prisma.swipe.findUnique({
        where: {
          swiperId_targetId: { swiperId: targetId, targetId: swiperId },
        },
      });

      if (reverseSwipe?.direction === "RIGHT") {
        // Mutual match! Sort IDs for consistency
        const [user1Id, user2Id] =
          swiperId < targetId ? [swiperId, targetId] : [targetId, swiperId];

        try {
          await prisma.match.create({
            data: { user1Id, user2Id },
          });
        } catch {
          // Match already exists (race condition) — that's fine
          return { matched: true };
        }

        // Send introduction email
        const [swiper, target] = await Promise.all([
          prisma.user.findUnique({ where: { id: swiperId } }),
          prisma.user.findUnique({ where: { id: targetId } }),
        ]);

        if (swiper && target) {
          sendMatchEmail({
            user1Name: swiper.name,
            user1Email: swiper.email,
            user1Role: swiper.role,
            user2Name: target.name,
            user2Email: target.email,
            user2Role: target.role,
          });
        }

        return { matched: true, matchName: target?.name };
      }
    }

    return { matched: false };
  } catch (e: unknown) {
    if (e instanceof Error && e.message.includes("Unique constraint")) {
      return { matched: false, error: "Already swiped on this user." };
    }
    return { matched: false, error: "Failed to record swipe." };
  }
}
