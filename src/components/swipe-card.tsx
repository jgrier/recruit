"use client";

import { motion, useMotionValue, useTransform, type PanInfo } from "framer-motion";
import type { JobSeekerCard, RecruiterCard } from "@/lib/types";

interface SwipeCardProps {
  card: JobSeekerCard | RecruiterCard;
  onSwipe: (direction: "LEFT" | "RIGHT") => void;
  isTop: boolean;
}

function isJobSeeker(card: JobSeekerCard | RecruiterCard): card is JobSeekerCard {
  return "bio" in card;
}

export function SwipeCard({ card, onSwipe, isTop }: SwipeCardProps) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-15, 15]);
  const rightOpacity = useTransform(x, [0, 100], [0, 1]);
  const leftOpacity = useTransform(x, [-100, 0], [1, 0]);

  function handleDragEnd(_: unknown, info: PanInfo) {
    const threshold = 100;
    if (info.offset.x > threshold) {
      onSwipe("RIGHT");
    } else if (info.offset.x < -threshold) {
      onSwipe("LEFT");
    }
  }

  const seeker = isJobSeeker(card);

  return (
    <motion.div
      className="absolute inset-0 cursor-grab active:cursor-grabbing"
      style={{ x, rotate, zIndex: isTop ? 10 : 0 }}
      drag={isTop ? "x" : false}
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.8}
      onDragEnd={handleDragEnd}
      initial={{ scale: isTop ? 1 : 0.95, opacity: isTop ? 1 : 0.5 }}
      animate={{ scale: isTop ? 1 : 0.95, opacity: isTop ? 1 : 0.7 }}
      exit={{
        x: x.get() > 0 ? 300 : -300,
        opacity: 0,
        transition: { duration: 0.3 },
      }}
    >
      <div className="h-full overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xl">
        {/* Stamp overlays */}
        <motion.div
          className="pointer-events-none absolute right-6 top-6 z-20 rounded-lg border-4 border-emerald-500 px-4 py-2 text-2xl font-bold text-emerald-500"
          style={{ opacity: rightOpacity, rotate: -12 }}
        >
          INTERESTED
        </motion.div>
        <motion.div
          className="pointer-events-none absolute left-6 top-6 z-20 rounded-lg border-4 border-red-500 px-4 py-2 text-2xl font-bold text-red-500"
          style={{ opacity: leftOpacity, rotate: 12 }}
        >
          PASS
        </motion.div>

        <div className="flex h-full flex-col p-6">
          {/* Header */}
          <div className="mb-4">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">{card.name}</h2>
                {seeker ? (
                  <p className="text-sm text-gray-500">
                    {(card as JobSeekerCard).desiredRole} &middot;{" "}
                    {(card as JobSeekerCard).yearsOfExp} years exp.
                  </p>
                ) : (
                  <p className="text-sm text-gray-500">
                    {(card as RecruiterCard).companyName} &middot;{" "}
                    {(card as RecruiterCard).jobTitle}
                  </p>
                )}
              </div>
              <span
                className={`rounded-full px-3 py-1 text-xs font-medium ${
                  seeker
                    ? "bg-blue-100 text-blue-700"
                    : "bg-purple-100 text-purple-700"
                }`}
              >
                {seeker ? "Job Seeker" : "Recruiter"}
              </span>
            </div>
          </div>

          {/* Skills */}
          <div className="mb-4">
            <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-400">
              {seeker ? "Skills" : "Required Skills"}
            </h3>
            <div className="flex flex-wrap gap-2">
              {(seeker
                ? (card as JobSeekerCard).skills
                : (card as RecruiterCard).requiredSkills
              ).map((skill) => (
                <span
                  key={skill}
                  className="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-700"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Description */}
          <div className="flex-1 overflow-auto">
            <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-400">
              {seeker ? "About" : "Job Description"}
            </h3>
            <p className="text-sm leading-relaxed text-gray-600">
              {seeker
                ? (card as JobSeekerCard).bio
                : (card as RecruiterCard).jobDescription}
            </p>
          </div>

          {/* Email */}
          <div className="mt-4 border-t border-gray-100 pt-3">
            <p className="text-xs text-gray-400">{card.email}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
