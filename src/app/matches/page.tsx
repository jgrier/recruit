"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@/context/user-context";
import { getMatches } from "@/actions/matches";
import { MatchCard } from "@/components/match-card";
import { LoadingSpinner } from "@/components/loading-spinner";

interface MatchData {
  matchId: string;
  matchDate: string;
  other: {
    id: string;
    name: string;
    email: string;
    role: string;
    [key: string]: unknown;
  };
}

export default function MatchesPage() {
  const { userId, isLoaded } = useUser();
  const router = useRouter();
  const [matches, setMatches] = useState<MatchData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isLoaded && !userId) {
      router.push("/");
    }
  }, [isLoaded, userId, router]);

  useEffect(() => {
    if (userId) {
      getMatches(userId).then((m) => {
        setMatches(m as unknown as MatchData[]);
        setLoading(false);
      });
    }
  }, [userId]);

  if (!isLoaded || loading) return <LoadingSpinner />;
  if (!userId) return null;

  return (
    <main className="mx-auto max-w-2xl px-4 py-8">
      <h1 className="mb-6 text-xl font-semibold text-gray-900">Your Matches</h1>

      {matches.length === 0 ? (
        <div className="py-20 text-center">
          <p className="mb-2 text-lg font-medium text-gray-700">No matches yet</p>
          <p className="text-sm text-gray-400">
            Keep swiping to find your perfect match!
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {matches.map((m) => (
            <MatchCard
              key={m.matchId}
              matchDate={m.matchDate}
              other={m.other as never}
            />
          ))}
        </div>
      )}
    </main>
  );
}
