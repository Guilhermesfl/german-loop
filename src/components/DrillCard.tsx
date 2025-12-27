"use client";

import { useMemo, useState } from "react";
import { Question } from "@/lib/questions";
import { Feedback } from "@/components/Feedback";

export type DrillCardProps = {
  question: Question;
  onAnswered: (selectedIndex: number, isCorrect: boolean) => void;
};

export function DrillCard({ question, onAnswered }: DrillCardProps) {
  const [selected, setSelected] = useState<number | null>(null);
  const hasAnswered = selected !== null;

  const optionLabels = useMemo(() => question.options, [question.options]);

  const handleSelect = (index: number) => {
    if (hasAnswered) return;
    setSelected(index);
    onAnswered(index, index === question.answerIndex);
  };

  return (
    <div className="w-full max-w-2xl rounded-2xl border border-white/10 bg-slate-900/80 p-6 shadow-2xl">
      <div className="flex items-center justify-between gap-4">
        <p className="text-xs uppercase tracking-[0.08em] text-emerald-200/90">{question.rule}</p>
        <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-slate-200/80">{question.level.toUpperCase()}</span>
      </div>
      <p className="mt-3 text-lg font-semibold text-white">{question.prompt}</p>

      <div className="mt-4 grid gap-2">
        {optionLabels.map((option, index) => {
          const isSelected = selected === index;
          const isCorrect = question.answerIndex === index;
          const stateClass = !hasAnswered
            ? "border-white/10 hover:border-white/30"
            : isCorrect
              ? "border-emerald-400/60 bg-emerald-400/10"
              : isSelected
                ? "border-rose-400/60 bg-rose-400/10"
                : "border-white/5";

          return (
            <button
              key={option + index}
              type="button"
              onClick={() => handleSelect(index)}
              className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left text-base text-slate-50 transition focus-visible:outline-none focus-visible:ring focus-visible:ring-emerald-200 ${stateClass}`}
            >
              <span>{option}</span>
              {hasAnswered && isCorrect && <span className="text-xs text-emerald-200">Correct</span>}
              {hasAnswered && !isCorrect && isSelected && (
                <span className="text-xs text-rose-200">Try again next</span>
              )}
            </button>
          );
        })}
      </div>

      <Feedback question={question} selectedIndex={selected} />
    </div>
  );
}
