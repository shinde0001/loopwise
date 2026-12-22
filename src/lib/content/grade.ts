import type { Language } from "@/lib/runner/types";
import type { Question } from "./schema";

export interface Graded { correct: boolean; feedback: string; mistake?: string }

/** Forgives spaces at line ends and a missing last newline, nothing else. */
export const normalizeOutput = (s: string) =>
  s.replace(/\r/g, "").split("\n").map((l) => l.trimEnd()).join("\n").replace(/\n+$/, "");
const squash = (s: string) => s.replace(/\s+/g, "");

/**
 * Answers arrive as text: an option id, typed output, typed code, a line number,
 * or (for "order") the chosen lines joined by newlines.
 */
export function grade(q: Question, answer: string): Graded {
  const right = { correct: true, feedback: q.explain };
  switch (q.type) {
    case "choice": {
      const o = /^\d+$/.test(answer) ? q.options[Number(answer)] : undefined;
      if (o?.correct) return right;
      return { correct: false, feedback: o?.why ?? "Look at it once more.", mistake: o?.mistake };
    }
    case "output":
      return normalizeOutput(answer) === normalizeOutput(q.answer) ? right : { correct: false, feedback: q.hint, mistake: `predict:${q.concept}` };
    case "blank":
      return q.accept.some((a) => squash(a) === squash(answer)) ? right : { correct: false, feedback: q.hint, mistake: `write:${q.concept}` };
    case "order":
      return answer === q.lines.join("\n") ? right : { correct: false, feedback: q.hint, mistake: `order:${q.concept}` };
    case "bug":
      return Number(answer) === q.line ? right : { correct: false, feedback: q.hint, mistake: `debug:${q.concept}` };
  }
}

/** Shown after two misses on a practice question. Never used for the final check. */
export function reveal(q: Question): string {
  switch (q.type) {
    case "choice": return q.options.find((o) => o.correct)!.text;
    case "output": return q.answer;
    case "blank": return q.accept[0];
    case "order": return q.lines.join("\n");
    case "bug": return `Line ${q.line}`;
  }
}

const PYTHON_NOISE = /[fFrRbBuU]{0,2}(?:"""[\s\S]*?"""|'''[\s\S]*?'''|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')|#[^\n]*/g;
/** Removes comments and text so "for" inside a comment does not count as a loop. In Python, // is a division. */
export const codeOnly = (code: string, language: Language = "c") => language === "bash"
  ? code.replace(/'[^']*'|"(?:\\[\s\S]|[^"\\])*"|(^|\s)#[^\n]*/g, (m) => (m[0] === "'" ? "''" : m[0] === '"' ? `"${(m.match(/\$\([^()]*\)|\$\{[^{}]*\}|\$[\w@*#?]+/g) ?? []).join(" ")}"` : " "))
  : language === "python"
  ? code.replace(PYTHON_NOISE, (m) => (m[0] === "#" ? " " : /^[a-zA-Z]*[fF]/.test(m) ? `""${[...m.matchAll(/\{([^{}]*)\}/g)].map((x) => ` ${x[1]}`).join("")}` : '""'))
  : code.replace(/"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|\/\/[^\n]*|\/\*[\s\S]*?\*\//g, (m) => (m[0] === "/" ? " " : '""'));
