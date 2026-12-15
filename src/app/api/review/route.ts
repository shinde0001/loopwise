import { z } from "zod";
import { route } from "@/lib/api";
import { grade } from "@/lib/content/grade";
import { lessonKey } from "@/lib/content/load";
import { recordAttempt } from "@/lib/mastery/progress";
import { finishReview, pickQuestions } from "@/lib/mastery/review";
import { lessonFrom, lessonRef } from "@/lib/requests";

const body = z.object({ ref: lessonRef, answers: z.record(z.string(), z.string().max(5_000)) });

export const POST = route(body, async ({ ref, answers }, user) => {
  const lessonId = lessonKey(lessonFrom(ref));
  // The same questions that the page showed today, chosen again here, so nobody can pick easier ones.
  const results = pickQuestions(user.id, lessonId).map((q) => {
    const answer = answers[q.id] ?? "";
    const g = grade(q, answer);
    recordAttempt({ userId: user.id, lessonId, itemId: q.id, kind: "review", correct: g.correct, answer, mistake: g.mistake });
    return { id: q.id, correct: g.correct, feedback: g.feedback };
  });
  return { results, ...finishReview(user.id, lessonId, results.filter((r) => r.correct).length, results.length) };
});
