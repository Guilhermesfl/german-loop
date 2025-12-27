import { Question } from "@/lib/questions";

type FeedbackProps = {
  question: Question;
  selectedIndex: number | null;
};

export function Feedback({ question, selectedIndex }: FeedbackProps) {
  if (selectedIndex === null) return null;
  const isCorrect = selectedIndex === question.answerIndex;
  return (
    <div
      className={`mt-4 rounded-lg border px-4 py-3 text-sm ${isCorrect ? "border-emerald-400/40 bg-emerald-400/10 text-emerald-100" : "border-rose-400/40 bg-rose-400/10 text-rose-100"}`}
    >
      <p className="font-semibold">
        {isCorrect ? "Correct" : "Not quite"}
      </p>
      <p className="mt-1 text-slate-100/90">{question.explanation}</p>
    </div>
  );
}
