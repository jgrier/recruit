"use server";

import { prisma } from "@/lib/db";
import { serializeSkills } from "@/lib/types";

interface CreateJobSeekerInput {
  name: string;
  email: string;
  skills: string[];
  bio: string;
  yearsOfExp: number;
  desiredRole: string;
}

interface CreateRecruiterInput {
  name: string;
  email: string;
  companyName: string;
  jobTitle: string;
  requiredSkills: string[];
  jobDescription: string;
}

export async function createJobSeekerProfile(input: CreateJobSeekerInput) {
  try {
    const user = await prisma.user.create({
      data: {
        name: input.name,
        email: input.email,
        role: "JOB_SEEKER",
        jobSeekerProfile: {
          create: {
            skills: serializeSkills(input.skills),
            bio: input.bio,
            yearsOfExp: input.yearsOfExp,
            desiredRole: input.desiredRole,
          },
        },
      },
    });
    return { userId: user.id };
  } catch (e: unknown) {
    if (e instanceof Error && e.message.includes("Unique constraint")) {
      return { error: "A user with this email already exists." };
    }
    return { error: "Failed to create profile. Please try again." };
  }
}

export async function createRecruiterProfile(input: CreateRecruiterInput) {
  try {
    const user = await prisma.user.create({
      data: {
        name: input.name,
        email: input.email,
        role: "RECRUITER",
        recruiterProfile: {
          create: {
            companyName: input.companyName,
            jobTitle: input.jobTitle,
            requiredSkills: serializeSkills(input.requiredSkills),
            jobDescription: input.jobDescription,
          },
        },
      },
    });
    return { userId: user.id };
  } catch (e: unknown) {
    if (e instanceof Error && e.message.includes("Unique constraint")) {
      return { error: "A user with this email already exists." };
    }
    return { error: "Failed to create profile. Please try again." };
  }
}
