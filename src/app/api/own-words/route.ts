import { z } from "zod";
import { route } from "@/lib/api";
import { lessonKey } from "@/lib/content/load";
import { recordAttempt } from "@/lib/mastery/progress";
import { lessonFrom, lessonRef } from "@/lib/requests";

/** Not graded. The student compares their words with a model answer. */
export const POST = route(z.object({ ref: lessonRef, text: z.string().min(20).max(5_000) }), async ({ ref, text }, user) => {
  const lesson = lessonFrom(ref);
  recordAttempt({ userId: user.id, lessonId: lessonKey(lesson), itemId: "own-words", kind: "own-words", correct: null, answer: text });
  return { model: lesson.ownWords.model };
});
