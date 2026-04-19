"use client";

import { motion, AnimatePresence } from "framer-motion";

interface MatchOverlayProps {
  show: boolean;
  matchName: string;
  onContinue: () => void;
}

export function MatchOverlay({ show, matchName, onContinue }: MatchOverlayProps) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="mx-4 max-w-sm rounded-2xl bg-white p-8 text-center shadow-2xl"
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.5, opacity: 0 }}
            transition={{ type: "spring", damping: 15, stiffness: 200 }}
          >
            <motion.div
              className="mb-4 text-6xl"
              initial={{ rotate: -20, scale: 0 }}
              animate={{ rotate: 0, scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 300 }}
            >
              🎉
            </motion.div>
            <h2 className="mb-2 text-3xl font-bold text-gray-900">It&apos;s a Match!</h2>
            <p className="mb-6 text-gray-500">
              You and <span className="font-semibold text-indigo-600">{matchName}</span>{" "}
              are both interested. An introduction email has been sent!
            </p>
            <button
              onClick={onContinue}
              className="rounded-lg bg-indigo-600 px-6 py-2.5 text-sm font-medium text-white hover:bg-indigo-700"
            >
              Keep Swiping
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
