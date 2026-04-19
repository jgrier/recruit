export type Role = "RECRUITER" | "JOB_SEEKER";
export type SwipeDirection = "LEFT" | "RIGHT";

export interface JobSeekerCard {
  id: string;
  name: string;
  email: string;
  skills: string[];
  bio: string;
  yearsOfExp: number;
  desiredRole: string;
}

export interface RecruiterCard {
  id: string;
  name: string;
  email: string;
  companyName: string;
  jobTitle: string;
  requiredSkills: string[];
  jobDescription: string;
}

export type CandidateCard = JobSeekerCard | RecruiterCard;

export function parseSkills(skills: string): string[] {
  return skills
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

export function serializeSkills(skills: string[]): string {
  return skills.join(", ");
}
