import { flags } from "@/lib/flags";
import { Question } from "@/lib/questions";

export type ParaphraseRequest = {
  items: Question[];
};

export async function paraphraseBatch(
  request: ParaphraseRequest,
): Promise<Question[]> {
  if (!flags.paraphraseEnabled || flags.paraphraseBudgetPerSession <= 0) {
    return request.items;
  }

  const key = process.env.OPENAI_API_KEY;
  if (!key) {
    return request.items;
  }

  try {
    const prompt = buildPrompt(request.items);
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${key}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: "You paraphrase German drill prompts and keep answers the same." },
          { role: "user", content: prompt },
        ],
        temperature: 0.3,
        max_tokens: 800,
      }),
    });

    if (!response.ok) {
      return request.items;
    }

    const data = await response.json();
    const text: string = data.choices?.[0]?.message?.content ?? "";
    const parsed = parseResponse(text, request.items);
    return parsed;
  } catch (error) {
    console.error("paraphrase failed", error);
    return request.items;
  }
}

function buildPrompt(items: Question[]): string {
  const lines = items.map((item, index) => {
    return `${index + 1}. Prompt: ${item.prompt}\nOptions: ${item.options.join(", ")}\nAnswerIndex: ${item.answerIndex}\nExplanation: ${item.explanation}`;
  });
  return [
    "Paraphrase the prompts to sound natural and short. Keep answerIndex and options unchanged.",
    "Return exactly the same number of lines; do not change answers.",
    lines.join("\n\n"),
  ].join("\n\n");
}

function parseResponse(text: string, original: Question[]): Question[] {
  if (!text.trim()) return original;
  const blocks = text.split(/\n\s*\n/).filter(Boolean);
  const updated: Question[] = [];

  for (let i = 0; i < original.length; i += 1) {
    const base = original[i];
    const block = blocks[i] ?? "";
    const promptMatch = block.match(/Prompt:\s*(.*)/i);
    const explMatch = block.match(/Explanation:\s*(.*)/i);
    updated.push({
      ...base,
      prompt: promptMatch?.[1]?.trim() || base.prompt,
      explanation: explMatch?.[1]?.trim() || base.explanation,
      source: "ai",
    });
  }

  return updated;
}
