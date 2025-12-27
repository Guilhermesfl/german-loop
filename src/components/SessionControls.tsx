"use client";

type Props = {
  onNext: () => void;
  onRestart: () => void;
  showNext: boolean;
};

export function SessionControls({ onNext, onRestart, showNext }: Props) {
  return (
    <div className="mt-4 flex w-full max-w-2xl flex-wrap items-center gap-3">
      {showNext && (
        <button
          type="button"
          onClick={onNext}
          className="inline-flex h-11 items-center justify-center rounded-lg bg-emerald-400 px-4 text-sm font-semibold text-emerald-950 transition hover:bg-emerald-300 focus-visible:outline-none focus-visible:ring focus-visible:ring-emerald-200"
        >
          Next
        </button>
      )}
      <button
        type="button"
        onClick={onRestart}
        className="inline-flex h-11 items-center justify-center rounded-lg border border-white/15 px-4 text-sm font-semibold text-white transition hover:border-white/40 focus-visible:outline-none focus-visible:ring focus-visible:ring-white/30"
      >
        Restart session
      </button>
    </div>
  );
}
