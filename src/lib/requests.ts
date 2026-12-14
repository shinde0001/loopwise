import { z } from "zod";
import { LANGUAGES } from "@/lib/runner/types";
import { readLesson } from "@/lib/content/load";

export const programSchema = z.object({
  language: z.enum(LANGUAGES), code: z.string().max(50_000), stdin: z.string().max(50_000).default(""),
});
export const lessonRef = z.object({ language: z.string(), level: z.string(), lesson: z.string() });

export function lessonFrom(ref: z.infer<typeof lessonRef>) {
  const lesson = readLesson(ref.language, ref.level, ref.lesson);
  if (!lesson) throw new Error(`Unknown lesson ${JSON.stringify(ref)}`);
  return lesson;
}
