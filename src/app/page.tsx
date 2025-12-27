import Link from "next/link";

const topics = [
  { value: "cases", label: "Cases (NOM/AKK/DAT/GEN)" },
  { value: "articles", label: "Articles & Gender" },
];

const levels = [
  { value: "a1", label: "A1" },
  { value: "a2", label: "A2" },
  { value: "b1", label: "B1" },
];

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-5xl flex-col gap-10 px-4 py-12 sm:px-8 lg:px-12">
      <header className="flex flex-col gap-4">
        <p className="text-sm font-semibold uppercase tracking-[0.08em] text-emerald-300">
          German Loop
        </p>
        <h1 className="text-4xl font-semibold leading-tight text-slate-50 sm:text-5xl">
          Practice German cases and articles in quick, focused loops.
        </h1>
        <p className="max-w-2xl text-lg text-slate-200/80">
          Pick a topic, set a level, and generate a fast drill session. Designed for
          mobile breaks with immediate feedback and explanations.
        </p>
      </header>

      <section className="grid gap-6 rounded-2xl border border-white/5 bg-white/5 p-6 shadow-lg backdrop-blur-lg sm:grid-cols-2">
        <div className="flex flex-col gap-4">
          <h2 className="text-xl font-semibold text-slate-50">Session setup</h2>
          <p className="text-sm text-slate-200/80">
            Choose what to practice. Questions are generated on the fly with
            deterministic templates (no account needed).
          </p>
        </div>
        <form
          action="/drill"
          method="get"
          className="flex flex-col gap-4 rounded-xl bg-slate-900/50 p-4 shadow-inner"
        >
          <label className="flex flex-col gap-2 text-sm text-slate-200">
            Topic
            <select
              name="topic"
              className="h-11 rounded-lg border border-white/10 bg-slate-950 px-3 text-slate-50 outline-none ring-emerald-400/50 focus:ring"
              defaultValue="cases"
            >
              {topics.map((topic) => (
                <option key={topic.value} value={topic.value} className="bg-slate-950">
                  {topic.label}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-2 text-sm text-slate-200">
            Level
            <select
              name="level"
              className="h-11 rounded-lg border border-white/10 bg-slate-950 px-3 text-slate-50 outline-none ring-emerald-400/50 focus:ring"
              defaultValue="a1"
            >
              {levels.map((level) => (
                <option key={level.value} value={level.value} className="bg-slate-950">
                  {level.label}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-2 text-sm text-slate-200">
            Number of questions
            <input
              type="number"
              name="count"
              min={5}
              max={30}
              defaultValue={12}
              className="h-11 rounded-lg border border-white/10 bg-slate-950 px-3 text-slate-50 outline-none ring-emerald-400/50 focus:ring"
            />
          </label>

          <button
            type="submit"
            className="mt-2 inline-flex h-11 items-center justify-center rounded-lg bg-emerald-400 px-4 text-sm font-semibold text-emerald-950 transition hover:bg-emerald-300 focus-visible:outline-none focus-visible:ring focus-visible:ring-emerald-200"
          >
            Generate and start
          </button>
        </form>
      </section>

      <section className="flex flex-col gap-3 rounded-2xl border border-white/5 bg-slate-900/40 p-5">
        <div className="flex flex-wrap items-center gap-3 text-sm text-slate-200/80">
          <span className="rounded-full bg-emerald-400/15 px-3 py-1 text-emerald-200">
            Anonymous
          </span>
          <span className="rounded-full bg-white/10 px-3 py-1 text-white/90">
            Offline-friendly drills
          </span>
          <span className="rounded-full bg-white/10 px-3 py-1 text-white/90">
            Instant feedback
          </span>
        </div>
        <p className="text-sm text-slate-200/75">
          Want to see a demo? Jump into a sample session with default settings.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/drill?topic=cases&level=a1&count=10"
            className="inline-flex items-center gap-2 rounded-lg bg-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/20 focus-visible:outline-none focus-visible:ring focus-visible:ring-emerald-200/60"
          >
            Start sample session
          </Link>
        </div>
      </section>
    </main>
  );
}
