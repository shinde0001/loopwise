import { z } from "zod";
import { LANGUAGES } from "@/lib/runner/types";

/** Every lesson must contain these steps, in this order. */
export const STEPS = ["open", "understand", "inside", "read", "predict", "write", "solve", "judge", "prove", "next"] as const;
export type StepId = (typeof STEPS)[number];
export const STEP_NAMES: Record<StepId, string> = {
  open: "The problem", understand: "The idea", inside: "Look inside", read: "Read it", predict: "Predict it",
  write: "Write it", solve: "Solve it", judge: "Use it well", prove: "Prove it", next: "What comes next",
};
/** One line about each step, for people who have not seen a lesson yet. */
export const STEP_ABOUT: Record<StepId, string> = {
  open: "Something at work goes wrong, and you cannot fix it yet.",
  understand: "What it is, why it exists, and an example from daily life.",
  inside: "What the computer does, one line at a time.",
  read: "A complete program, explained line by line.",
  predict: "Say what the code will do before you run it.",
  write: "Type it yourself, run it, then change it and see.",
  solve: "Real tasks, tested automatically, with hints when you need them.",
  judge: "When to use it, when not to, and what interviewers ask.",
  prove: "Explain it in your own words and pass the check.",
  next: "The first problem is fixed. A new one appears.",
};

const base = {
  id: z.string(),
  prompt: z.string(),
  /** Program shown with the question. */
  code: z.string().optional(),
  stdin: z.string().default(""),
  /** Shown once the answer is right. */
  explain: z.string(),
  concept: z.string(),
};
export const questionSchema = z.discriminatedUnion("type", [
  z.object({
    ...base, type: z.literal("choice"),
    options: z.array(z.object({
      text: z.string(), correct: z.boolean().optional(),
      /** Why this option is wrong, without revealing the right one. */
      why: z.string().optional(), mistake: z.string().optional(),
    })).min(2),
  }),
  z.object({ ...base, code: z.string(), type: z.literal("output"), answer: z.string(), hint: z.string() }),
  z.object({ ...base, type: z.literal("blank"), accept: z.array(z.string()).min(1), hint: z.string() }),
  z.object({
    ...base, type: z.literal("order"), lines: z.array(z.string()).min(3),
    /** Lines that look right but do not belong. */
    extra: z.array(z.string()).default([]), hint: z.string(),
  }),
  z.object({ ...base, code: z.string(), type: z.literal("bug"), line: z.number().int(), hint: z.string() }),
]);
export type Question = z.infer<typeof questionSchema>;

export const testSchema = z.object({
  stdin: z.string().default(""), expect: z.string(), hidden: z.boolean().default(false),
  /** What this test is about. Safe to show for hidden tests. */
  about: z.string(),
});
export const exerciseSchema = z.object({
  id: z.string(), title: z.string(), level: z.enum(["warm-up", "core", "stretch"]), required: z.boolean().default(true),
  concept: z.string(), story: z.string(), task: z.string(),
  hints: z.array(z.string()).min(3),
  /** Patterns the code must contain, so a lesson on loops is solved with a loop. */
  mustUse: z.array(z.object({ pattern: z.string(), say: z.string() })).default([]),
  /** One test is enough when the program reads no input. */
  tests: z.array(testSchema).min(1),
  /** The starter does not compile. Repairing it is the exercise. */
  broken: z.boolean().default(false),
  solutionNotes: z.string(),
});
export type Exercise = z.infer<typeof exerciseSchema>;

/**
 * A project (one program that grows over several stages) or a logic challenge
 * (one stage, with a debrief). Everything is in one file: tasks/<id>.yaml
 */
export const taskSchema = z.object({
  id: z.string(), kind: z.enum(["project", "challenge"]), title: z.string(), tagline: z.string(), minutes: z.number(),
  /** The lesson that opens this task when it is complete. */
  after: z.string(),
  context: z.array(z.string()).min(1),
  /** What every input is guaranteed to be. */
  rules: z.array(z.string()).default([]),
  starter: z.string(),
  stages: z.array(exerciseSchema.extend({
    solution: z.string(),
    /** Typical wrong versions, made from the solution. The tests must catch each of them. */
    wrong: z.array(z.object({ find: z.string(), put: z.string(), why: z.string() })).default([]),
  })).min(1),
  /** Shown only after everything is solved. */
  debrief: z.object({
    idea: z.string(), cost: z.string(), other: z.array(z.object({ title: z.string(), text: z.string() })).min(1),
    mistakes: z.array(z.string()).min(1), spot: z.string(),
  }),
});
export type TaskData = z.infer<typeof taskSchema>;

export const lessonSchema = z.object({
  id: z.string(), title: z.string(), tagline: z.string(), minutes: z.number(),
  concepts: z.array(z.string()).min(1), requires: z.array(z.string()),
  goals: z.array(z.string()).min(3),
  example: z.object({ stdin: z.string().default(""), output: z.string(), lines: z.record(z.string(), z.string()) }),
  demos: z.record(z.string(), z.object({ stdin: z.string().default(""), output: z.string().optional(),
    /** The compiler warns on purpose. */
    warns: z.boolean().default(false),
    /** It does not compile, or it stops while running, on purpose. This is the mistake we must name. */
    fails: z.string().optional() })).default({}),
  asks: z.array(questionSchema),
  exercises: z.array(exerciseSchema).min(2),
  ownWords: z.object({ prompt: z.string(), model: z.string() }),
  check: z.array(questionSchema).min(6),
  references: z.array(z.object({ title: z.string(), url: z.string().url() })).min(1),
});
export type LessonData = z.infer<typeof lessonSchema>;

export const courseSchema = z.object({
  language: z.enum(LANGUAGES), level: z.string(), title: z.string(), intro: z.string(),
  modules: z.array(z.object({
    title: z.string(), work: z.string(),
    lessons: z.array(z.object({ id: z.string(), title: z.string() })),
    project: z.string().optional(),
  })),
});
export type Course = z.infer<typeof courseSchema>;

export const LEVELS = ["beginner", "intermediate", "advanced", "ai", "deep"] as const;
export const LEVEL_NAMES = { beginner: "Beginner", intermediate: "Intermediate", advanced: "Advanced", ai: "AI & Real Work", deep: "Deep Learning & Modern AI" } as const;
const level = z.object({ say: z.string(), topics: z.array(z.string()).min(5) });
export const languagesSchema = z.array(z.object({
  id: z.enum(LANGUAGES), name: z.string(), say: z.string(), born: z.string(), choose: z.string(), uses: z.array(z.string()).min(3),
  levels: z.object({ beginner: level, intermediate: level, advanced: level, ai: level, deep: level.optional() }),
}));
/** The levels that a language has. The fifth one exists only where there is a plan for it (Python). */
export const levelsOf = (l: { levels: Partial<Record<(typeof LEVELS)[number], unknown>> }) => LEVELS.filter((lv) => l.levels[lv]);
