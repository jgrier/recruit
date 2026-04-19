import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-4">
      <div className="mb-12 text-center">
        <h1 className="mb-3 text-5xl font-bold tracking-tight text-gray-900">
          Recruit
        </h1>
        <p className="text-lg text-gray-500">
          Swipe right on your next opportunity
        </p>
      </div>

      <div className="flex w-full max-w-2xl flex-col gap-6 sm:flex-row">
        <Link
          href="/profile/create?role=JOB_SEEKER"
          className="group flex flex-1 flex-col items-center justify-center rounded-2xl border-2 border-blue-200 bg-white p-10 shadow-sm transition hover:border-blue-400 hover:shadow-md"
        >
          <div className="mb-4 text-5xl">👤</div>
          <h2 className="mb-2 text-xl font-semibold text-gray-900 group-hover:text-blue-600">
            I&apos;m a Job Seeker
          </h2>
          <p className="text-center text-sm text-gray-500">
            Create your profile and discover exciting opportunities
          </p>
        </Link>

        <Link
          href="/profile/create?role=RECRUITER"
          className="group flex flex-1 flex-col items-center justify-center rounded-2xl border-2 border-purple-200 bg-white p-10 shadow-sm transition hover:border-purple-400 hover:shadow-md"
        >
          <div className="mb-4 text-5xl">🏢</div>
          <h2 className="mb-2 text-xl font-semibold text-gray-900 group-hover:text-purple-600">
            I&apos;m a Recruiter
          </h2>
          <p className="text-center text-sm text-gray-500">
            Post your role and find the perfect candidate
          </p>
        </Link>
      </div>

      <p className="mt-8 text-sm text-gray-400">
        Already have a profile?{" "}
        <Link href="/profile/select" className="text-indigo-600 hover:underline">
          Sign in here
        </Link>
      </p>
    </main>
  );
}
