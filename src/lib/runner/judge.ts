import { codeOnly, normalizeOutput } from "@/lib/content/grade";
import type { Exercise } from "@/lib/content/schema";
import { explainRun, type Explanation } from "@/lib/diagnostics/explain";
import { runner, type Language } from "./index";

export interface Verdict {
  status: "passed" | "failed" | "compile_error" | "rule" | "busy";
  passedCount: number;
  total: number;
  explanations: Explanation[];
  /** The first failing test. Hidden tests reveal only what they are about. */
  failed: { about: string; hidden: boolean; stdin?: string; expected?: string; got?: string; note?: string } | null;
  rule?: string;
}

/** Points out the kind of difference, which is often the whole bug. */
export function compareNote(expected: string, got: string): string | undefined {
  if (!got) return "Your program printed nothing.";
  const squash = (s: string) => s.replace(/\s+/g, "").toLowerCase();
  if (squash(expected) === squash(got)) return "The content is right. Only spaces, new lines or capital letters are different.";
  const e = expected.split("\n"), g = got.split("\n");
  if (g.length === e.length + 1 && (g.slice(1).join("\n") === expected || g.slice(0, -1).join("\n") === expected)) return "Your program printed one line too many. Compare the first and the last line.";
  if (g.length === e.length - 1 && (e.slice(1).join("\n") === got || e.slice(0, -1).join("\n") === got)) return "One line is missing. Compare the first and the last line.";
  const at = e.findIndex((l, i) => l !== g[i]);
  return at > 0 ? `The first ${at === 1 ? "line is" : `${at} lines are`} right. The first difference is on line ${at + 1}.` : undefined;
}

export async function judge(language: Language, code: string, exercise: Pick<Exercise, "tests" | "mustUse">): Promise<Verdict> {
  const total = exercise.tests.length;
  const base: Verdict = { status: "failed", passedCount: 0, total, explanations: [], failed: null };
  const results = await runner.runMany(language, code, exercise.tests.map((t) => t.stdin));
  if (results[0].status === "compile_error" || results[0].status === "busy") {
    return { ...base, status: results[0].status, explanations: explainRun(results[0]) };
  }
  const good = results.map((r, i) => r.status === "ok" && normalizeOutput(r.stdout) === normalizeOutput(exercise.tests[i].expect));
  base.passedCount = good.filter(Boolean).length;
  const firstBad = good.indexOf(false);
  if (firstBad >= 0) {
    const t = exercise.tests[firstBad], r = results[firstBad];
    const expected = normalizeOutput(t.expect), got = normalizeOutput(r.stdout);
    // Program messages can contain input values, so they stay private for hidden tests.
    const explanations = explainRun(r).map((e) => (t.hidden ? { ...e, original: undefined } : e));
    return {
      ...base, explanations,
      failed: t.hidden ? { about: t.about, hidden: true }
        : { about: t.about, hidden: false, stdin: t.stdin, expected, got, note: r.status === "ok" ? compareNote(expected, got) : undefined },
    };
  }
  const plain = codeOnly(code, language);
  const broken = exercise.mustUse.find((m) => !new RegExp(m.pattern).test(plain));
  if (broken) return { ...base, status: "rule", rule: broken.say };
  return { ...base, status: "passed", explanations: explainRun(results[0]) };
}
