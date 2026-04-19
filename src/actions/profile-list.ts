"use server";

import { prisma } from "@/lib/db";

export async function getProfiles() {
  const users = await prisma.user.findMany({
    include: { jobSeekerProfile: true, recruiterProfile: true },
    orderBy: { createdAt: "desc" },
  });

  return users.map((u) => ({
    id: u.id,
    name: u.name,
    email: u.email,
    role: u.role,
    detail:
      u.role === "JOB_SEEKER"
        ? u.jobSeekerProfile?.desiredRole ?? ""
        : `${u.recruiterProfile?.companyName ?? ""} — ${u.recruiterProfile?.jobTitle ?? ""}`,
  }));
}
