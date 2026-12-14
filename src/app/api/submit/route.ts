import { z } from "zod";
import { route } from "@/lib/api";
import { lessonKey, readTask } from "@/lib/content/load";
import { recordAttempt, updateCompletion } from "@/lib/mastery/progress";
import { lessonFrom, lessonRef } from "@/lib/requests";
import { judge } from "@/lib/runner/judge";

const body = z.object({ ref: lessonRef, id: z.string(), code: z.string().max(50_000) });

export const POST = route(body, async ({ ref, id, code }, user) => {
  const task = readTask(ref.language, ref.level, ref.lesson);
  const lesson = task ? null : lessonFrom(ref);
  const owner = (task ?? lesson)!;
  const exercise = (task ? task.stages : lesson!.exercises).find((e) => e.id === id);
  if (!exercise) throw new Error(`Unknown exercise ${id}`);
  const verdict = await judge(owner.language, code, exercise);
  if (verdict.status !== "busy") {
    recordAttempt({
      userId: user.id, lessonId: lessonKey(owner), itemId: id, kind: "exercise",
      correct: verdict.status === "passed", answer: code, mistake: verdict.explanations[0]?.mistake ?? verdict.failed?.about,
    });
  }
  const passed = verdict.status === "passed";
  return {
    ...verdict, ...(lesson ? updateCompletion(user.id, lesson) : { complete: false }),
    solution: passed ? { code: lesson ? lesson.solutions[id] : task!.stages.find((s) => s.id === id)!.solution, notes: exercise.solutionNotes } : null,
  };
});
