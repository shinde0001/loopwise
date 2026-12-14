import { z } from "zod";
import { route } from "@/lib/api";
import { lessonKey } from "@/lib/content/load";
import { recordAttempt, updateCompletion } from "@/lib/mastery/progress";
import { lessonFrom, lessonRef } from "@/lib/requests";
import { judge } from "@/lib/runner/judge";

const body = z.object({ ref: lessonRef, id: z.string(), code: z.string().max(50_000) });

export const POST = route(body, async ({ ref, id, code }, user) => {
  const lesson = lessonFrom(ref);
  const exercise = lesson.exercises.find((e) => e.id === id);
  if (!exercise) throw new Error(`Unknown exercise ${id}`);
  const verdict = await judge(lesson.language, code, exercise);
  if (verdict.status !== "busy") {
    recordAttempt({
      userId: user.id, lessonId: lessonKey(lesson), itemId: id, kind: "exercise",
      correct: verdict.status === "passed", answer: code, mistake: verdict.explanations[0]?.mistake ?? verdict.failed?.about,
    });
  }
  const passed = verdict.status === "passed";
  return {
    ...verdict, ...updateCompletion(user.id, lesson),
    solution: passed ? { code: lesson.solutions[id], notes: exercise.solutionNotes } : null,
  };
});
