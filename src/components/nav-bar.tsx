"use client";

import Link from "next/link";
import { useUser } from "@/context/user-context";
import { useRouter } from "next/navigation";

export function NavBar() {
  const { userId, name, clearUser, isLoaded } = useUser();
  const router = useRouter();

  if (!isLoaded || !userId) return null;

  return (
    <nav className="sticky top-0 z-50 border-b border-gray-200 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-3">
        <Link href="/" className="text-lg font-bold text-indigo-600">
          Recruit
        </Link>
        <div className="flex items-center gap-4 text-sm">
          <Link href="/swipe" className="text-gray-700 hover:text-indigo-600">
            Swipe
          </Link>
          <Link href="/matches" className="text-gray-700 hover:text-indigo-600">
            Matches
          </Link>
          <Link href="/profile/select" className="text-gray-700 hover:text-indigo-600">
            Switch
          </Link>
          <span className="text-gray-400">|</span>
          <span className="font-medium text-gray-700">{name}</span>
          <button
            onClick={() => {
              clearUser();
              router.push("/");
            }}
            className="text-gray-400 hover:text-red-500"
          >
            Sign Out
          </button>
        </div>
      </div>
    </nav>
  );
}
