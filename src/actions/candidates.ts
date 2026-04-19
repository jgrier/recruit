"use server";

import { prisma } from "@/lib/db";
import { parseSkills } from "@/lib/types";
import type { Role, JobSeekerCard, RecruiterCard } from "@/lib/types";

export async function getCandidates(
  userId: string,
  role: Role
): Promise<(JobSeekerCard | RecruiterCard)[]> {
  const oppositeRole = role === "JOB_SEEKER" ? "RECRUITER" : "JOB_SEEKER";

  // Get IDs the user has already swiped on
  const swiped = await prisma.swipe.findMany({
    where: { swiperId: userId },
    select: { targetId: true },
  });
  const swipedIds = new Set(swiped.map((s) => s.targetId));

  if (oppositeRole === "JOB_SEEKER") {
    const users = await prisma.user.findMany({
      where: { role: "JOB_SEEKER" },
      include: { jobSeekerProfile: true },
    });
    return users
      .filter((u) => !swipedIds.has(u.id))
      .map((u) => ({
        id: u.id,
        name: u.name,
        email: u.email,
        skills: parseSkills(u.jobSeekerProfile!.skills),
        bio: u.jobSeekerProfile!.bio,
        yearsOfExp: u.jobSeekerProfile!.yearsOfExp,
        desiredRole: u.jobSeekerProfile!.desiredRole,
      }));
  } else {
    const users = await prisma.user.findMany({
      where: { role: "RECRUITER" },
      include: { recruiterProfile: true },
    });
    return users
      .filter((u) => !swipedIds.has(u.id))
      .map((u) => ({
        id: u.id,
        name: u.name,
        email: u.email,
        companyName: u.recruiterProfile!.companyName,
        jobTitle: u.recruiterProfile!.jobTitle,
        requiredSkills: parseSkills(u.recruiterProfile!.requiredSkills),
        jobDescription: u.recruiterProfile!.jobDescription,
      }));
  }
}
