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

/** A Bash script without comments and texts. What stands in $( ), ${ } and $name inside of double quotes is code, so it stays. */
function bashCode(code: string): string {
  let i = 0;
  const read = (end: string): string => {
    let out = "", depth = 0;
    while (i < code.length) {
      const c = code[i];
      if (c === end && depth === 0) return out;
      if (c === "\\") { out += code.slice(i, i + 2); i += 2; continue; }
      if (end === ")" && c === "(") depth++;
      if (end === ")" && c === ")") depth--;
      if (c === "'") { const to = code.indexOf("'", i + 1); i = to < 0 ? code.length : to + 1; out += "''"; continue; }
      if (c === "#" && /(^|[\s;(])$/.test(code.slice(0, i))) { while (i < code.length && code[i] !== "\n") i++; out += " "; continue; }
      if (c === '"') { i++; out += `"${quoted()}"`; i++; continue; }
      out += c; i++;
    }
    return out;
  };
  const quoted = (): string => {
    const parts: string[] = [];
    while (i < code.length && code[i] !== '"') {
      if (code[i] === "\\") { i += 2; continue; }
      if (code.startsWith("$(", i)) { i += 2; parts.push(`$(${read(")")})`); i++; continue; }
      const m = code.slice(i).match(/^\$(?:\{[^{}]*\}|[\w@*#?!]+)/);
      if (m) { parts.push(m[0]); i += m[0].length; } else i++;
    }
    return parts.join(" ");
  };
  return read("");
}

const PYTHON_NOISE = /[fFrRbBuU]{0,2}(?:"""[\s\S]*?"""|'''[\s\S]*?'''|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')|#[^\n]*/g;
/** Removes comments and text so "for" inside a comment does not count as a loop. In Python, // is a division. */
export const codeOnly = (code: string, language: Language = "c") => language === "bash"
  ? bashCode(code)
  : language === "python"
  ? code.replace(PYTHON_NOISE, (m) => (m[0] === "#" ? " " : /^[a-zA-Z]*[fF]/.test(m) ? `""${[...m.matchAll(/\{([^{}]*)\}/g)].map((x) => ` ${x[1]}`).join("")}` : '""'))
  : code.replace(language === "rust" ? /"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\\n])'|\/\/[^\n]*|\/\*[\s\S]*?\*\//g : /"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|\/\/[^\n]*|\/\*[\s\S]*?\*\//g, (m) => (m[0] === "/" ? " " : '""'));
