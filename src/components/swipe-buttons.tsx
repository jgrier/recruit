"use client";

interface SwipeButtonsProps {
  onPass: () => void;
  onInterested: () => void;
  disabled?: boolean;
}

export function SwipeButtons({ onPass, onInterested, disabled }: SwipeButtonsProps) {
  return (
    <div className="flex items-center justify-center gap-6 py-4">
      <button
        onClick={onPass}
        disabled={disabled}
        className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-red-300 bg-white text-2xl text-red-500 shadow-lg transition hover:border-red-500 hover:bg-red-50 active:scale-95 disabled:opacity-50"
        aria-label="Pass"
      >
        ✕
      </button>
      <button
        onClick={onInterested}
        disabled={disabled}
        className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-emerald-300 bg-white text-2xl text-emerald-500 shadow-lg transition hover:border-emerald-500 hover:bg-emerald-50 active:scale-95 disabled:opacity-50"
        aria-label="Interested"
      >
        ✓
      </button>
    </div>
  );
}
