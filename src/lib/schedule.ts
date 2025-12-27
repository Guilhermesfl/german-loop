import { Question } from "@/lib/questions";

export type SessionPlan = {
  questions: Question[];
  due: number;
};

export function scheduleSession(questions: Question[], durationMinutes = 8): SessionPlan {
  const now = Date.now();
  return {
    questions,
    due: now + durationMinutes * 60 * 1000,
  };
}
