"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence } from "framer-motion";
import { useUser } from "@/context/user-context";
import { getCandidates } from "@/actions/candidates";
import { recordSwipe } from "@/actions/swipe";
import { SwipeCard } from "@/components/swipe-card";
import { SwipeButtons } from "@/components/swipe-buttons";
import { MatchOverlay } from "@/components/match-overlay";
import { LoadingSpinner } from "@/components/loading-spinner";
import type { JobSeekerCard, RecruiterCard } from "@/lib/types";

export default function SwipePage() {
  const { userId, role, isLoaded } = useUser();
  const router = useRouter();
  const [candidates, setCandidates] = useState<(JobSeekerCard | RecruiterCard)[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [swiping, setSwiping] = useState(false);
  const [matchName, setMatchName] = useState<string | null>(null);

  useEffect(() => {
    if (isLoaded && (!userId || !role)) {
      router.push("/");
    }
  }, [isLoaded, userId, role, router]);

  useEffect(() => {
    if (userId && role) {
      getCandidates(userId, role).then((c) => {
        setCandidates(c);
        setLoading(false);
      });
    }
  }, [userId, role]);

  const handleSwipe = useCallback(
    async (direction: "LEFT" | "RIGHT") => {
      if (swiping || !userId || currentIndex >= candidates.length) return;
      setSwiping(true);

      const target = candidates[currentIndex];
      const result = await recordSwipe(userId, target.id, direction);

      if (result.matched) {
        setMatchName(result.matchName ?? target.name);
      }

      setCurrentIndex((i) => i + 1);
      setSwiping(false);
    },
    [swiping, userId, currentIndex, candidates]
  );

  if (!isLoaded || loading) return <LoadingSpinner />;
  if (!userId) return null;

  const remaining = candidates.slice(currentIndex);
  const done = remaining.length === 0;

  return (
    <main className="mx-auto flex max-w-lg flex-col items-center px-4 py-8">
      <h1 className="mb-6 text-xl font-semibold text-gray-900">
        {role === "JOB_SEEKER" ? "Discover Opportunities" : "Discover Talent"}
      </h1>

      {done ? (
        <div className="flex flex-col items-center py-20">
          <p className="mb-2 text-lg font-medium text-gray-700">
            No more candidates!
          </p>
          <p className="text-sm text-gray-400">
            Check back later for new profiles.
          </p>
        </div>
      ) : (
        <>
          <div className="relative h-[480px] w-full max-w-sm">
            <AnimatePresence>
              {remaining.slice(0, 2).map((card, i) => (
                <SwipeCard
                  key={card.id}
                  card={card}
                  isTop={i === 0}
                  onSwipe={handleSwipe}
                />
              ))}
            </AnimatePresence>
          </div>
          <SwipeButtons
            onPass={() => handleSwipe("LEFT")}
            onInterested={() => handleSwipe("RIGHT")}
            disabled={swiping}
          />
        </>
      )}

      <MatchOverlay
        show={matchName !== null}
        matchName={matchName ?? ""}
        onContinue={() => setMatchName(null)}
      />
    </main>
  );
}
