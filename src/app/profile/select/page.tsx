"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useUser } from "@/context/user-context";
import { LoadingSpinner } from "@/components/loading-spinner";
import { getProfiles } from "@/actions/profile-list";

interface Profile {
  id: string;
  name: string;
  email: string;
  role: string;
  detail: string;
}

export default function SelectProfilePage() {
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [loading, setLoading] = useState(true);
  const { setUser } = useUser();
  const router = useRouter();

  useEffect(() => {
    getProfiles().then((p) => {
      setProfiles(p);
      setLoading(false);
    });
  }, []);

  function selectProfile(p: Profile) {
    setUser({
      userId: p.id,
      role: p.role as "JOB_SEEKER" | "RECRUITER",
      name: p.name,
    });
    router.push("/swipe");
  }

  if (loading) return <LoadingSpinner />;

  const seekers = profiles.filter((p) => p.role === "JOB_SEEKER");
  const recruiters = profiles.filter((p) => p.role === "RECRUITER");

  return (
    <main className="mx-auto max-w-2xl px-4 py-12">
      <div className="mb-8 text-center">
        <h1 className="text-2xl font-bold text-gray-900">Select a Profile</h1>
        <p className="mt-1 text-sm text-gray-500">
          Choose an existing profile or create a new one
        </p>
      </div>

      {seekers.length > 0 && (
        <section className="mb-8">
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-blue-600">
            Job Seekers
          </h2>
          <div className="space-y-2">
            {seekers.map((p) => (
              <button
                key={p.id}
                onClick={() => selectProfile(p)}
                className="flex w-full items-center justify-between rounded-lg border border-gray-200 bg-white px-4 py-3 text-left transition hover:border-blue-300 hover:shadow-sm"
              >
                <div>
                  <p className="font-medium text-gray-900">{p.name}</p>
                  <p className="text-sm text-gray-500">{p.detail}</p>
                </div>
                <span className="text-xs text-gray-400">{p.email}</span>
              </button>
            ))}
          </div>
        </section>
      )}

      {recruiters.length > 0 && (
        <section className="mb-8">
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-purple-600">
            Recruiters
          </h2>
          <div className="space-y-2">
            {recruiters.map((p) => (
              <button
                key={p.id}
                onClick={() => selectProfile(p)}
                className="flex w-full items-center justify-between rounded-lg border border-gray-200 bg-white px-4 py-3 text-left transition hover:border-purple-300 hover:shadow-sm"
              >
                <div>
                  <p className="font-medium text-gray-900">{p.name}</p>
                  <p className="text-sm text-gray-500">{p.detail}</p>
                </div>
                <span className="text-xs text-gray-400">{p.email}</span>
              </button>
            ))}
          </div>
        </section>
      )}

      {profiles.length === 0 && (
        <p className="text-center text-gray-400">No profiles yet.</p>
      )}

      <div className="flex justify-center gap-4">
        <Link
          href="/profile/create?role=JOB_SEEKER"
          className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
        >
          New Job Seeker
        </Link>
        <Link
          href="/profile/create?role=RECRUITER"
          className="rounded-lg bg-purple-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-purple-700"
        >
          New Recruiter
        </Link>
      </div>
    </main>
  );
}
