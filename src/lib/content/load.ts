import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { cache } from "react";
import { parse } from "yaml";
import type { Language } from "@/lib/runner/types";
import { courseSchema, languagesSchema, lessonSchema, STEPS, taskSchema, type Course, type LessonData, type StepId, type TaskData } from "./schema";

const ROOT = path.join(process.cwd(), "content");
const safe = (s: string) => /^[a-z0-9-]+$/.test(s);

export interface Lesson extends LessonData {
  language: Language;
  level: string;
  exampleCode: string;
  demoCode: Record<string, string>;
  starters: Record<string, string>;
  solutions: Record<string, string>;
  steps: { id: StepId; title: string; mdx: string }[];
}

/** lesson.mdx is split into steps by lines like:  === open | The machine that would not stop */
export function splitSteps(mdx: string) {
  const steps: Lesson["steps"] = [];
  for (const line of mdx.split("\n")) {
    const m = line.match(/^===\s+(\w+)\s*\|\s*(.+)$/);
    if (m) {
      if (!STEPS.includes(m[1] as StepId)) throw new Error(`Unknown step "${m[1]}"`);
      steps.push({ id: m[1] as StepId, title: m[2].trim(), mdx: "" });
    } else if (steps.length) steps[steps.length - 1].mdx += line + "\n";
    else if (line.trim()) throw new Error("Text found before the first === step line");
  }
  return steps;
}

export function readLesson(language: string, level: string, id: string): Lesson | null {
  if (![language, level, id].every(safe)) return null;
  const dir = path.join(ROOT, language, level, id);
  if (!existsSync(path.join(dir, "lesson.yaml"))) return null;
  const read = (f: string) => readFileSync(path.join(dir, f), "utf8");
  const data = lessonSchema.parse(parse(read("lesson.yaml")));
  const ext = { c: "c", cpp: "cpp", python: "py", bash: "sh", rust: "rs" }[language as Lesson["language"]];
  const each = (names: string[], file: (n: string) => string) => Object.fromEntries(names.map((n) => [n, read(file(n))]));
  const ids = data.exercises.map((e) => e.id);
  return {
    ...data, language: language as Lesson["language"], level,
    exampleCode: read(`example.${ext}`),
    demoCode: each(Object.keys(data.demos), (n) => `demos/${n}.${ext}`),
    starters: each(ids, (n) => `exercises/${n}.starter.${ext}`),
    solutions: each(ids, (n) => `exercises/${n}.solution.${ext}`),
    steps: splitSteps(read("lesson.mdx")),
  };
}
export const getLesson = cache(readLesson);

export const getCourse = cache((language: string, level: string): Course | null => {
  if (![language, level].every(safe)) return null;
  const file = path.join(ROOT, "maps", `${language}-${level}.yaml`);
  return existsSync(file) ? courseSchema.parse(parse(readFileSync(file, "utf8"))) : null;
});

/** Lessons that are written, as opposed to only planned in the map. */
export const writtenLessons = cache((language: string, level: string): Set<string> => {
  const dir = path.join(ROOT, language, level);
  if (!safe(language) || !safe(level) || !existsSync(dir)) return new Set();
  return new Set(readdirSync(dir).filter((d) => existsSync(path.join(dir, d, "lesson.yaml"))));
});

export interface Task extends TaskData { language: Lesson["language"]; level: string }
export function readTask(language: string, level: string, id: string): Task | null {
  if (![language, level, id].every(safe)) return null;
  const file = path.join(ROOT, language, level, "tasks", `${id}.yaml`);
  return existsSync(file) ? { ...taskSchema.parse(parse(readFileSync(file, "utf8"))), language: language as Lesson["language"], level } : null;
}
/** All projects and challenges of a level. Challenges keep the order of the lessons that open them. */
export const getTasks = cache((language: string, level: string): Task[] => {
  const dir = path.join(ROOT, language, level, "tasks");
  if (!safe(language) || !safe(level) || !existsSync(dir)) return [];
  const order = getCourse(language, level)?.modules.flatMap((m) => m.lessons.map((l) => l.id)) ?? [];
  return readdirSync(dir).filter((f) => f.endsWith(".yaml")).map((f) => readTask(language, level, f.slice(0, -5))!)
    .sort((a, b) => order.indexOf(a.after) - order.indexOf(b.after));
});

export const lessonKey = (l: { language: string; level: string; id: string }) => `${l.language}/${l.level}/${l.id}`;

export const getLanguages = cache(() => languagesSchema.parse(parse(readFileSync(path.join(ROOT, "maps", "languages.yaml"), "utf8"))));
