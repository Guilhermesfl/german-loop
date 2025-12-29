"use client";

import { useMemo, useState } from "react";
import { Question } from "@/lib/questions";
import { DrillCard } from "@/components/DrillCard";
import { SessionControls } from "@/components/SessionControls";
import { AdSlot } from "@/components/ad/AdSlot";

export type SessionViewProps = {
  questions: Question[];
  topic: string;
  level: string;
  onRestart?: () => void;
};

type Answer = {
  questionId: string;
  selected: number;
  correct: boolean;
};

export function SessionView({ questions, topic, level, onRestart }: SessionViewProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);

  const currentQuestion = questions[currentIndex];
  const hasAnsweredCurrent = answers.some((a) => a.questionId === currentQuestion?.id);
  const isComplete = answers.length >= questions.length;

  const accuracy = useMemo(() => {
    if (answers.length === 0) return 0;
    const correct = answers.filter((a) => a.correct).length;
    return Math.round((correct / answers.length) * 100);
  }, [answers]);

  const handleAnswered = (selected: number, isCorrect: boolean) => {
    setAnswers((prev) => {
      if (prev.some((a) => a.questionId === currentQuestion.id)) return prev;
      return [...prev, { questionId: currentQuestion.id, selected, correct: isCorrect }];
    });
  };

  const goNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((idx) => idx + 1);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setAnswers([]);
    if (onRestart) {
      onRestart();
    }
  };

  if (!questions.length) {
    return (
      <div className="rounded-xl border border-white/10 bg-slate-900/70 p-6 text-slate-100">
        No questions available for this selection.
      </div>
    );
  }

  if (isComplete) {
    return (
      <div className="flex w-full max-w-3xl flex-col gap-4 rounded-2xl border border-white/10 bg-slate-900/80 p-6 text-slate-50">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.08em] text-emerald-200/80">Session complete</p>
            <h2 className="text-2xl font-semibold text-white">{topic} · {level.toUpperCase()}</h2>
          </div>
          <div className="rounded-full bg-emerald-400/15 px-4 py-2 text-sm font-semibold text-emerald-200">
            {accuracy}% correct
          </div>
        </div>

        <div className="flex flex-wrap gap-2 text-sm text-slate-200/80">
          <span className="rounded-full bg-white/10 px-3 py-1">Questions: {questions.length}</span>
          <span className="rounded-full bg-white/10 px-3 py-1">Correct: {answers.filter((a) => a.correct).length}</span>
          <span className="rounded-full bg-white/10 px-3 py-1">Missed: {answers.filter((a) => !a.correct).length}</span>
        </div>

        <button
          type="button"
          onClick={handleRestart}
          className="inline-flex h-11 w-fit items-center justify-center rounded-lg bg-emerald-400 px-4 text-sm font-semibold text-emerald-950 transition hover:bg-emerald-300 focus-visible:outline-none focus-visible:ring focus-visible:ring-emerald-200"
        >
          Restart session
        </button>

        <AdSlot placement="summary" />
      </div>
    );
  }

  return (
    <div className="flex w-full flex-col items-center gap-4">
      <div className="flex w-full max-w-2xl items-center justify-between text-sm text-slate-200/80">
        <span className="rounded-full bg-white/5 px-3 py-1">Topic: {topic}</span>
        <span className="rounded-full bg-white/5 px-3 py-1">{currentIndex + 1} / {questions.length}</span>
      </div>

      {currentQuestion && (
        <DrillCard key={currentQuestion.id} question={currentQuestion} onAnswered={handleAnswered} />
      )}

      <SessionControls
        onNext={goNext}
        onRestart={handleRestart}
        showNext={hasAnsweredCurrent && currentIndex < questions.length - 1}
      />
    </div>
  );
}
