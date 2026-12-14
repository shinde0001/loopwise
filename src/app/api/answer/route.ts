import { z } from "zod";
import { route } from "@/lib/api";
import { grade, reveal } from "@/lib/content/grade";
import { lessonKey } from "@/lib/content/load";
import { missesOn, recordAttempt } from "@/lib/mastery/progress";
import { lessonFrom, lessonRef } from "@/lib/requests";

const body = z.object({ ref: lessonRef, id: z.string(), answer: z.string().max(5_000) });

/** Practice questions inside a lesson: instant feedback, as many tries as needed. */
export const POST = route(body, async ({ ref, id, answer }, user) => {
  const lesson = lessonFrom(ref);
  const q = lesson.asks.find((x) => x.id === id);
  if (!q) throw new Error(`Unknown question ${id}`);
  const g = grade(q, answer);
  const lessonId = lessonKey(lesson);
  recordAttempt({ userId: user.id, lessonId, itemId: id, kind: "ask", correct: g.correct, answer, mistake: g.mistake });
  const answerShown = !g.correct && missesOn(user.id, lessonId, id) >= 2 ? { answer: reveal(q), explain: q.explain } : null;
  return { correct: g.correct, feedback: g.feedback, reveal: answerShown };
});
