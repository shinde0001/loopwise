import { z } from "zod";
import { route } from "@/lib/api";
import { getCourse } from "@/lib/content/load";
import { LEVELS } from "@/lib/content/schema";
import { keySchema, lessonFrom, lessonRef, modelSchema } from "@/lib/requests";
import { PROBLEM_TEXT, TutorError } from "@/lib/tutor/gemini";
import { makePractice } from "@/lib/tutor/practice";

export const POST = route(z.object({ key: keySchema, model: modelSchema, ref: lessonRef }), async ({ key, model, ref }, user) => {
  const lesson = lessonFrom(ref);
  const all = getCourse(ref.language, ref.level)?.modules.flatMap((m) => m.lessons) ?? [];
  const known = all.slice(0, all.findIndex((l) => l.id === lesson.id)).map((l) => l.title);
  const before = LEVELS.slice(0, LEVELS.indexOf(ref.level as "beginner"));
  if (before.length) known.unshift(`everything in the level${before.length > 1 ? "s" : ""} ${before.join(", ").replace(/, (\w+)$/, " and $1")}`);
  try {
    return { exercise: await makePractice({ userId: user.id, lesson, key, model, known }) };
  } catch (e) {
    if (e instanceof TutorError) return { problem: PROBLEM_TEXT[e.kind] };
    throw new Error("practice failed"); // never the original error: it could contain the request
  }
});
