"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { TagInput } from "./tag-input";
import { useUser } from "@/context/user-context";
import { createRecruiterProfile } from "@/actions/profile";

export function RecruiterForm() {
  const router = useRouter();
  const { setUser } = useUser();
  const [skills, setSkills] = useState<string[]>([]);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    const form = new FormData(e.currentTarget);
    const name = form.get("name") as string;
    const email = form.get("email") as string;
    const companyName = form.get("companyName") as string;
    const jobTitle = form.get("jobTitle") as string;
    const jobDescription = form.get("jobDescription") as string;

    if (skills.length === 0) {
      setError("Please add at least one required skill.");
      setSubmitting(false);
      return;
    }

    const result = await createRecruiterProfile({
      name,
      email,
      companyName,
      jobTitle,
      requiredSkills: skills,
      jobDescription,
    });

    if (result.error) {
      setError(result.error);
      setSubmitting(false);
      return;
    }

    setUser({ userId: result.userId!, role: "RECRUITER", name });
    router.push("/swipe");
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {error && (
        <div className="rounded-lg bg-red-50 p-3 text-sm text-red-600">{error}</div>
      )}
      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700">Name</label>
        <input
          name="name"
          required
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
        />
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700">Email</label>
        <input
          name="email"
          type="email"
          required
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
        />
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700">Company Name</label>
        <input
          name="companyName"
          required
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
        />
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700">Job Title</label>
        <input
          name="jobTitle"
          required
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
        />
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700">
          Required Skills
        </label>
        <TagInput tags={skills} onChange={setSkills} placeholder="e.g. React, TypeScript..." />
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700">
          Job Description
        </label>
        <textarea
          name="jobDescription"
          required
          rows={4}
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
        />
      </div>
      <button
        type="submit"
        disabled={submitting}
        className="w-full rounded-lg bg-indigo-600 py-2.5 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-50"
      >
        {submitting ? "Creating..." : "Create Profile & Start Swiping"}
      </button>
    </form>
  );
}
