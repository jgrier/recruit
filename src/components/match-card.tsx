import type { JobSeekerCard, RecruiterCard } from "@/lib/types";

interface MatchCardProps {
  matchDate: string;
  other: (JobSeekerCard | RecruiterCard) & { role: string };
}

function isJobSeeker(card: { role: string }): boolean {
  return card.role === "JOB_SEEKER";
}

export function MatchCard({ matchDate, other }: MatchCardProps) {
  const seeker = isJobSeeker(other);

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">{other.name}</h3>
          <p className="text-sm text-gray-500">
            {seeker
              ? `${(other as JobSeekerCard).desiredRole} · ${(other as JobSeekerCard).yearsOfExp} years`
              : `${(other as RecruiterCard).companyName} · ${(other as RecruiterCard).jobTitle}`}
          </p>
        </div>
        <span
          className={`rounded-full px-3 py-1 text-xs font-medium ${
            seeker ? "bg-blue-100 text-blue-700" : "bg-purple-100 text-purple-700"
          }`}
        >
          {seeker ? "Job Seeker" : "Recruiter"}
        </span>
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {(seeker
          ? (other as JobSeekerCard).skills
          : (other as RecruiterCard).requiredSkills
        ).map((skill) => (
          <span
            key={skill}
            className="rounded-full bg-gray-100 px-2.5 py-0.5 text-xs text-gray-600"
          >
            {skill}
          </span>
        ))}
      </div>

      <p className="mt-3 text-sm text-gray-600">
        {seeker ? (other as JobSeekerCard).bio : (other as RecruiterCard).jobDescription}
      </p>

      <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-3">
        <a
          href={`mailto:${other.email}`}
          className="text-sm font-medium text-indigo-600 hover:text-indigo-800"
        >
          {other.email}
        </a>
        <span className="text-xs text-gray-400">
          Matched {new Date(matchDate).toLocaleDateString()}
        </span>
      </div>
    </div>
  );
}
