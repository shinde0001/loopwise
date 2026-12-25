import { randomUUID } from "node:crypto";
import { z } from "zod";
import { publicExercise, type PublicExercise } from "@/lib/content/public";
import type { Lesson } from "@/lib/content/load";
import type { Exercise } from "@/lib/content/schema";
import { judge, type Verdict } from "@/lib/runner/judge";
import { ask, TutorError, type Message } from "./gemini";

/** What Gemini must send back. Nothing of it is trusted before the sandbox has proved it. */
const made = z.object({
  title: z.string().min(3).max(80), story: z.string().min(10).max(500), task: z.string().min(10).max(1_000), hint: z.string().min(5).max(500),
  starter: z.string().min(10).max(4_000), solution: z.string().min(20).max(8_000), notes: z.string().min(5).max(800),
  tests: z.array(z.object({ about: z.string().min(2).max(100), stdin: z.string().max(1_000), expect: z.string().min(1).max(2_000) })).min(1).max(5),
});

const NAME = { c: "C (C17, one file, gcc -Wall -Wextra without any warning)", cpp: "C++20 (one file, no warnings)", python: "Python 3.10 (standard library only)", bash: "Bash 5.1 script (GNU coreutils, grep, sed, awk; errors also count as output)", rust: "Rust 2021 (one file main.rs, standard library only, no crates, rustc without any warning)" };
const SYSTEM = `You write one small programming exercise for a student of Loopwise, a course for graduates and adults who are not technical.
Rules:
- Simple English: short sentences, common words. Adult situations from work or daily life, never childish.
- Use only what the student has learned up to this lesson. The exercise must practise today's ideas, in a new situation.
- The program reads from standard input (or nothing) and prints to standard output. The task says exactly what is read and what is printed, with the exact wording and format.
- The output is always the same for the same input: no time, no random numbers, no addresses, no files, no network.
- The starter compiles, contains the frame of the program, and does not solve the exercise.
- 3 or 4 tests. The first is an ordinary example. The others are edge cases. A program that reads nothing has exactly one test. Work out each expected output carefully, character by character.
Answer with JSON only: {"title","story","task","hint","starter","solution","notes","tests":[{"about","stdin","expect"}]}`;

type Item = { userId: string; language: Lesson["language"]; exercise: Exercise; solution: string; misses: number };
/** Practice lives only in memory. It is extra, so losing it at a restart costs nothing. */
// On globalThis, because each API route can get its own copy of this file.
const items = ((globalThis as { practice?: Map<string, Item> }).practice ??= new Map<string, Item>());

export async function makePractice(o: { userId: string; lesson: Lesson; key: string; model: string; known: string[]; fetcher?: typeof fetch }): Promise<PublicExercise> {
  const { lesson } = o;
  const messages: Message[] = [{ role: "user", text: [
    `Language: ${NAME[lesson.language]}. Level: ${lesson.level}. Lesson: ${lesson.title}. Today's ideas: ${lesson.concepts.join(", ")}.`,
    `The student already knows these lessons: ${o.known.join("; ") || "none, this is the first one"}.`,
    `The lesson already has these exercises, so choose another situation: ${lesson.exercises.map((e) => e.title).join("; ")}.`,
  ].join("\n") }];
  // An exercise that fails its own tests is never shown. Gemini gets one chance to repair it.
  for (let round = 0; round < 2; round++) {
    const text = await ask({ key: o.key, model: o.model, system: SYSTEM, messages, json: true, fetcher: o.fetcher });
    let problem: string;
    const parsed = made.safeParse(readJson(text));
    if (!parsed.success) problem = "The JSON did not have the right shape.";
    else {
      const m = parsed.data;
      const exercise: Exercise = {
        id: "practice", broken: false, concept: lesson.concepts[0], title: m.title, level: "core", required: false, story: m.story, task: m.task,
        hints: [m.hint], mustUse: [], solutionNotes: m.notes, tests: m.tests.map((t, i) => ({ ...t, hidden: i >= 2 })),
      };
      const good = await judge(lesson.language, m.solution, exercise);
      if (good.status === "busy") throw new TutorError("other");
      const start = good.status === "passed" ? await judge(lesson.language, m.starter, exercise) : null;
      if (good.status === "passed" && !good.explanations.length && start && start.status !== "passed" && start.status !== "compile_error") {
        const id = randomUUID();
        if (items.size >= 200) items.delete(items.keys().next().value!);
        items.set(id, { userId: o.userId, language: lesson.language, exercise: { ...exercise, id }, solution: m.solution, misses: 0 });
        return publicExercise({ ...exercise, id }, m.starter);
      }
      problem = good.status !== "passed" ? `Your solution did not pass your own tests: ${good.status}. ${JSON.stringify(good.failed ?? good.explanations[0]?.original ?? "")}`
        : good.explanations.length ? `Your solution has a warning: ${good.explanations[0].original ?? good.explanations[0].title}`
        : "The starter does not compile, or it already solves the exercise.";
    }
    messages.push({ role: "model", text }, { role: "user", text: `${problem} Send the complete corrected JSON.` });
  }
  throw new TutorError("unproved");
}

function readJson(text: string): unknown {
  try { return JSON.parse(text.replace(/^```(?:json)?\s*|\s*```$/g, "")); } catch { return null; }
}

export async function submitPractice(userId: string, id: string, code: string): Promise<(Verdict & { complete: false; solution: { code: string; notes: string } | null }) | null> {
  const item = items.get(id);
  if (!item || item.userId !== userId) return null;
  const verdict = await judge(item.language, code, item.exercise);
  if (verdict.status !== "passed" && verdict.status !== "busy") item.misses++;
  const open = verdict.status === "passed" || item.misses >= 3;
  return { ...verdict, complete: false, solution: open ? { code: item.solution, notes: item.exercise.solutionNotes } : null };
}
