import { createHash } from "node:crypto";
import { z } from "zod";
import { route } from "@/lib/api";
import { lessonFrom, lessonRef } from "@/lib/requests";
import { readTask } from "@/lib/content/load";
import { publicExercise } from "@/lib/content/public";
import { keySchema, modelSchema } from "@/lib/requests";
import { ask, PROBLEM_TEXT, TutorError, type Message } from "@/lib/tutor/gemini";
import { material, SYSTEM, type Mode } from "@/lib/tutor/prompt";

const body = z.object({
  key: keySchema, model: modelSchema,
  mode: z.enum(["hint", "why", "line", "simpler", "example", "chat", "words", "test"]),
  ref: lessonRef.optional(), exercise: z.string().max(80).optional(),
  code: z.string().max(20_000).optional(), output: z.string().max(4_000).optional(), problem: z.string().max(2_000).optional(),
  rung: z.number().int().min(0).max(3).optional(), line: z.number().int().min(1).max(2_000).optional(),
  question: z.string().max(2_000).optional(),
  history: z.array(z.object({ role: z.enum(["user", "model"]), text: z.string().max(4_000) })).max(8).default([]),
});

/** The same question about the same code gets the same answer, without using the student's limit again. */
const cache = new Map<string, string>();

export const POST = route(body, async (b) => {
  try {
    if (b.mode === "test") return { text: await ask({ key: b.key, model: b.model, system: "Answer with the single word OK.", messages: [{ role: "user", text: "Test" }] }) };
    // Only public parts reach Gemini: never solutions, model answers or hidden tests.
    let ctx: Parameters<typeof material>[0] = { code: b.code, output: b.output, problem: b.problem };
    if (b.ref) {
      const task = readTask(b.ref.language, b.ref.level, b.ref.lesson);
      const lesson = task ? null : lessonFrom(b.ref);
      const e = task ? task.stages.find((s) => s.id === b.exercise) : lesson!.exercises.find((x) => x.id === b.exercise);
      ctx = { ...ctx, lessonTitle: task?.title ?? lesson!.title, level: b.ref.level, concepts: lesson?.concepts, ownWords: lesson?.ownWords.prompt, exercise: e && publicExercise(e, "") };
    }
    const messages: Message[] = [...b.history, { role: "user", text: material(ctx, b.mode as Mode, b) }];
    const id = createHash("sha256").update(JSON.stringify([b.model, messages])).digest("hex");
    const known = cache.get(id);
    if (known) return { text: known };
    const text = await ask({ key: b.key, model: b.model, system: SYSTEM, messages });
    if (cache.size > 300) cache.delete(cache.keys().next().value!);
    cache.set(id, text);
    return { text };
  } catch (e) {
    if (e instanceof TutorError) return { problem: e.kind, text: PROBLEM_TEXT[e.kind] };
    throw new Error("tutor failed"); // never the original error: it could contain the request
  }
});
