export type Question = {
  id: string;
  prompt: string;
  options: string[];
  answerIndex: number;
  explanation: string;
  rule: string;
  level: string;
  source: "template" | "ai";
};

export type QuestionParams = {
  topic: "cases" | "articles";
  level: "a1" | "a2" | "b1";
  count: number;
  seed?: string;
};

const caseTemplates: Question[] = [
  {
    id: "cases-1",
    prompt: "Ich sehe ___ Hund.",
    options: ["der", "den", "dem", "des"],
    answerIndex: 1,
    explanation: "Akkusativ singular maskulin uses 'den'.",
    rule: "Akkusativ maskulin",
    level: "a1",
    source: "template",
  },
  {
    id: "cases-2",
    prompt: "Das Buch liegt auf ___ Tisch.",
    options: ["der", "den", "dem", "des"],
    answerIndex: 2,
    explanation: "Dativ maskulin nach 'auf' mit Position (wo?).",
    rule: "Dativ nach Wechselpräposition",
    level: "a1",
    source: "template",
  },
  {
    id: "cases-3",
    prompt: "Die Farbe ___ Autos ist blau.",
    options: ["der", "die", "dem", "des"],
    answerIndex: 3,
    explanation: "Genitiv neutrum nutzt 'des' + Genitiv-s (hier Auto -> Autos).",
    rule: "Genitiv neutrum",
    level: "a2",
    source: "template",
  },
  {
    id: "cases-4",
    prompt: "___ Mann hilft dem Kind.",
    options: ["Der", "Den", "Dem", "Des"],
    answerIndex: 0,
    explanation: "Nominativ Subjekt: 'Der Mann' hilft.",
    rule: "Nominativ Subjekt",
    level: "a1",
    source: "template",
  },
  {
    id: "cases-5",
    prompt: "Wir gedenken ___ Verstorbenen.",
    options: ["des", "den", "dem", "der"],
    answerIndex: 0,
    explanation: "Genitiv nach 'gedenken' → 'des Verstorbenen'.",
    rule: "Genitiv nach Verb",
    level: "b1",
    source: "template",
  },
];

const articleTemplates: Question[] = [
  {
    id: "articles-1",
    prompt: "___ Apfel ist frisch.",
    options: ["Der", "Die", "Das", "Den"],
    answerIndex: 0,
    explanation: "'Apfel' ist maskulin; Nominativ → 'Der'.",
    rule: "Artikel Nominativ maskulin",
    level: "a1",
    source: "template",
  },
  {
    id: "articles-2",
    prompt: "Ich kaufe ___ Banane.",
    options: ["der", "die", "das", "den"],
    answerIndex: 1,
    explanation: "'Banane' ist feminin; Akkusativ → 'die'.",
    rule: "Artikel Akkusativ feminin",
    level: "a1",
    source: "template",
  },
  {
    id: "articles-3",
    prompt: "Er hilft ___ Kind.",
    options: ["dem", "den", "das", "der"],
    answerIndex: 0,
    explanation: "'Kind' ist neutrum; Dativ → 'dem'.",
    rule: "Artikel Dativ neutrum",
    level: "a1",
    source: "template",
  },
  {
    id: "articles-4",
    prompt: "Das ist das Auto ___ Nachbarn.",
    options: ["des", "der", "dem", "den"],
    answerIndex: 0,
    explanation: "Genitiv maskulin → 'des Nachbarn'.",
    rule: "Artikel Genitiv maskulin",
    level: "a2",
    source: "template",
  },
  {
    id: "articles-5",
    prompt: "Ich sehe ___ alten Film nochmal.",
    options: ["den", "der", "dem", "des"],
    answerIndex: 0,
    explanation: "Akkusativ maskulin schwache Adjektivendung nach bestimmtem Artikel → 'den alten Film'.",
    rule: "Akkusativ maskulin mit Adjektiv",
    level: "b1",
    source: "template",
  },
];

function pickTemplates(topic: QuestionParams["topic"]): Question[] {
  return topic === "cases" ? caseTemplates : articleTemplates;
}

function seededShuffle<T>(items: T[], seed: string): T[] {
  let state = hashSeed(seed);
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    // Simple LCG to stay deterministic
    state = (1664525 * state + 1013904223) % 4294967296;
    const j = state % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function hashSeed(seed: string): number {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i += 1) {
    h ^= seed.charCodeAt(i);
    h += (h << 1) + (h << 4) + (h << 7) + (h << 8) + (h << 24);
  }
  return Math.abs(h >>> 0);
}

export function generateQuestions(params: QuestionParams): Question[] {
  const { topic, level, count, seed = "default" } = params;
  const order = { a1: 0, a2: 1, b1: 2 } as const;
  const templates = pickTemplates(topic).filter((t) => order[t.level as keyof typeof order] <= order[level]);
  const pool = templates.length > 0 ? templates : pickTemplates(topic);
  const shuffled = seededShuffle(pool, `${seed}-${topic}-${level}`);

  const result: Question[] = [];
  for (let i = 0; i < count; i += 1) {
    const base = shuffled[i % shuffled.length];
    result.push({
      ...base,
      id: `${base.id}-${seed}-${i}`,
    });
  }
  return result;
}
