import { z } from "zod";
import { route } from "@/lib/api";
import { grade } from "@/lib/content/grade";
import { lessonKey } from "@/lib/content/load";
import { PASS_SCORE, recordAttempt, saveCheck, updateCompletion } from "@/lib/mastery/progress";
import { lessonFrom, lessonRef } from "@/lib/requests";

const body = z.object({ ref: lessonRef, answers: z.record(z.string(), z.string().max(5_000)) });

export const POST = route(body, async ({ ref, answers }, user) => {
  const lesson = lessonFrom(ref);
  const lessonId = lessonKey(lesson);
  const results = lesson.check.map((q) => {
    const answer = answers[q.id] ?? "";
    const g = grade(q, answer);
    recordAttempt({ userId: user.id, lessonId, itemId: q.id, kind: "check", correct: g.correct, answer, mistake: g.mistake });
    return { id: q.id, correct: g.correct, feedback: g.feedback };
  });
  const score = Math.round((100 * results.filter((r) => r.correct).length) / results.length);
  saveCheck(user.id, lessonId, score);
  return { score, needed: PASS_SCORE, results, ...updateCompletion(user.id, lesson), passed: score >= PASS_SCORE };
});
