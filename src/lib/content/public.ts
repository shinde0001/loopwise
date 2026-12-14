import type { Exercise, Question } from "./schema";

/** What the browser is allowed to know about a question: never the answer. */
export interface PublicQuestion {
  id: string; type: Question["type"]; prompt: string; code?: string;
  choices?: { id: number; text: string }[];
}
export interface PublicExercise {
  id: string; title: string; level: Exercise["level"]; required: boolean; story: string; task: string;
  hints: string[]; starter: string; samples: { stdin: string; expect: string; about: string }[]; hiddenCount: number;
}

function hash(s: string) {
  let h = 2166136261;
  for (const ch of s) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  h ^= h >>> 13; h = Math.imul(h, 0x5bd1e995); h ^= h >>> 15;
  return h >>> 0;
}
/** Same order every time, but unrelated to the order in the file. */
export const shuffled = <T extends { id: number }>(items: T[], seed: string) =>
  [...items].sort((a, b) => hash(`${seed}/${a.id}`) - hash(`${seed}/${b.id}`));

export function publicQuestion(q: Question): PublicQuestion {
  const out: PublicQuestion = { id: q.id, type: q.type, prompt: q.prompt, code: q.code };
  if (q.type === "choice") out.choices = shuffled(q.options.map((o, id) => ({ id, text: o.text })), q.id);
  if (q.type === "order") {
    const all = [...q.lines, ...q.extra].map((text, id) => ({ id, text }));
    let order = shuffled(all, q.id);
    if (order.every((o, i) => o.id === i)) order = order.reverse();
    // Ids follow the shuffled order, otherwise they would give the answer away.
    out.choices = order.map((o, id) => ({ id, text: o.text }));
  }
  return out;
}

export function publicExercise(e: Exercise, starter: string): PublicExercise {
  return {
    id: e.id, title: e.title, level: e.level, required: e.required, story: e.story, task: e.task, hints: e.hints, starter,
    samples: e.tests.filter((t) => !t.hidden).map(({ stdin, expect, about }) => ({ stdin, expect, about })),
    hiddenCount: e.tests.filter((t) => t.hidden).length,
  };
}
