"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { generateQuestions, Question } from "@/lib/questions";
import { paraphraseBatch } from "@/lib/ai/paraphrase";
import { SessionView } from "@/components/SessionView";

export default function DrillPage() {
  const search = useSearchParams();
  const router = useRouter();
  const topic = (search.get("topic") as "cases" | "articles") || "cases";
  const level = (search.get("level") as "a1" | "a2" | "b1") || "a1";
  const count = Math.min(Math.max(Number(search.get("count")) || 12, 5), 30);
  const [seed] = useState(() => search.get("seed") || `${Date.now()}`);

  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(false);

  const baseQuestions = useMemo(
    () => generateQuestions({ topic, level, count, seed }),
    [topic, level, count, seed],
  );

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      setLoading(true);
      const withParaphrase = await paraphraseBatch({ items: baseQuestions });
      if (!cancelled) {
        setQuestions(withParaphrase);
        setLoading(false);
      }
    };
    load();
    return () => {
      cancelled = true;
    };
  }, [baseQuestions]);

  const handleRestart = () => {
    const newSeed = `${Date.now()}`;
    router.replace(`/drill?topic=${topic}&level=${level}&count=${count}&seed=${newSeed}`);
  };

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-5xl flex-col items-center gap-8 px-4 py-10 sm:px-8 lg:px-12">
      <header className="flex w-full max-w-3xl flex-col gap-2 text-center sm:text-left">
        <p className="text-xs uppercase tracking-[0.08em] text-emerald-200/80">Drill session</p>
        <h1 className="text-3xl font-semibold text-white sm:text-4xl">{topicLabel(topic)}</h1>
        <p className="text-sm text-slate-200/80">Level {level.toUpperCase()} · {count} questions</p>
      </header>

      {loading && (
        <div className="w-full max-w-2xl rounded-2xl border border-white/10 bg-slate-900/70 p-4 text-center text-sm text-slate-200/80">
          Generating questions...
        </div>
      )}

      {!loading && (
        <SessionView questions={questions} topic={topic} level={level} onRestart={handleRestart} />
      )}
    </main>
  );
}

function topicLabel(topic: string) {
  if (topic === "articles") return "Articles & Gender";
  return "Cases (NOM/AKK/DAT/GEN)";
}
