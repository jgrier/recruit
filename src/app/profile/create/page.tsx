"use client";

import { useSearchParams } from "next/navigation";
import { JobSeekerForm } from "@/components/job-seeker-form";
import { RecruiterForm } from "@/components/recruiter-form";
import Link from "next/link";
import { Suspense } from "react";

function CreateProfileContent() {
  const params = useSearchParams();
  const role = params.get("role");

  if (role !== "JOB_SEEKER" && role !== "RECRUITER") {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center px-4">
        <p className="mb-4 text-gray-500">Invalid role. Please choose one:</p>
        <div className="flex gap-4">
          <Link
            href="/profile/create?role=JOB_SEEKER"
            className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
          >
            Job Seeker
          </Link>
          <Link
            href="/profile/create?role=RECRUITER"
            className="rounded-lg bg-purple-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-purple-700"
          >
            Recruiter
          </Link>
        </div>
      </main>
    );
  }

  const isSeeker = role === "JOB_SEEKER";

  return (
    <main className="mx-auto max-w-lg px-4 py-12">
      <div className="mb-8 text-center">
        <h1 className="text-2xl font-bold text-gray-900">
          {isSeeker ? "Create Job Seeker Profile" : "Create Recruiter Profile"}
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          {isSeeker
            ? "Tell recruiters about yourself"
            : "Describe the role you're hiring for"}
        </p>
      </div>
      <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        {isSeeker ? <JobSeekerForm /> : <RecruiterForm />}
      </div>
      <p className="mt-4 text-center text-sm text-gray-400">
        Already have a profile?{" "}
        <Link href="/profile/select" className="text-indigo-600 hover:underline">
          Select it here
        </Link>
      </p>
    </main>
  );
}

export default function CreateProfilePage() {
  return (
    <Suspense>
      <CreateProfileContent />
    </Suspense>
  );
}
