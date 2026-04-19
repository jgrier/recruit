"use server";

import { prisma } from "@/lib/db";
import { parseSkills } from "@/lib/types";

export async function getMatches(userId: string) {
  const matches = await prisma.match.findMany({
    where: {
      OR: [{ user1Id: userId }, { user2Id: userId }],
    },
    include: {
      user1: {
        include: { jobSeekerProfile: true, recruiterProfile: true },
      },
      user2: {
        include: { jobSeekerProfile: true, recruiterProfile: true },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  return matches.map((m) => {
    const other = m.user1Id === userId ? m.user2 : m.user1;
    const profile =
      other.role === "JOB_SEEKER"
        ? {
            skills: parseSkills(other.jobSeekerProfile!.skills),
            bio: other.jobSeekerProfile!.bio,
            yearsOfExp: other.jobSeekerProfile!.yearsOfExp,
            desiredRole: other.jobSeekerProfile!.desiredRole,
          }
        : {
            companyName: other.recruiterProfile!.companyName,
            jobTitle: other.recruiterProfile!.jobTitle,
            requiredSkills: parseSkills(other.recruiterProfile!.requiredSkills),
            jobDescription: other.recruiterProfile!.jobDescription,
          };

    return {
      matchId: m.id,
      matchDate: m.createdAt.toISOString(),
      other: {
        id: other.id,
        name: other.name,
        email: other.email,
        role: other.role,
        ...profile,
      },
    };
  });
}
