/**
 * Proves that the content is true: every example compiles and prints what the
 * lesson says, every answer is right, and every exercise can be solved.
 */
import { compile } from "@mdx-js/mdx";
import remarkGfm from "remark-gfm";
import { spawn, spawnSync } from "node:child_process";
import { existsSync, readdirSync } from "node:fs";
import path from "node:path";
import { grade, normalizeOutput, reveal } from "../src/lib/content/grade";
import { getTasks, readLesson, type Lesson, type Task } from "../src/lib/content/load";
import { courseSchema, languagesSchema, STEPS, type Question } from "../src/lib/content/schema";
import { explainRun } from "../src/lib/diagnostics/explain";
import { judge } from "../src/lib/runner/judge";
import { runner } from "../src/lib/runner";
import { LANGUAGES } from "../src/lib/runner/types";
import { usualLine } from "../src/lib/content/usual-line";
import { makeDemos, makeMistakes } from "./demo.mjs";
import { parse } from "yaml";
import { readFileSync } from "node:fs";

/** A full check is split over several processes. Each one takes every nth lesson and task. */
const PARTS = 4;
const part = process.argv[2]?.startsWith("--part=") ? Number(process.argv[2].slice(7)) : null;
if (part === null && process.argv.length === 2) {
  const done = await Promise.all(Array.from({ length: PARTS }, (_, i) => new Promise<{ out: string; code: number }>((resolve) => {
    let out = "";
    const child = spawn("npx", ["tsx", "scripts/check-content.mts", `--part=${i}`], { stdio: ["ignore", "pipe", "inherit"] });
    child.stdout.on("data", (c) => (out += c));
    child.on("close", (code) => resolve({ out, code: code ?? 1 }));
  })));
  // A part that stopped before its last line has not checked everything.
  const sums = done.map((d) => d.out.match(/(\d+) lesson\(s\), (\d+) task\(s\), (\d+) checks, (\d+) problem/)?.slice(1).map(Number));
  if (sums.some((x) => !x)) { console.error("✗ A part of the check stopped before its end."); process.exit(1); }
  const [l, t, c, bad] = [0, 1, 2, 3].map((i) => sums.reduce((a, x) => a + x![i], 0));
  console.log(`${l} lesson(s), ${t} task(s), ${c} checks, ${bad} problem(s)`);
  process.exit(done.some((d) => d.code) ? 1 : 0);
}
let turn = 0;
const mine = () => part === null || turn++ % PARTS === part;

/** The labs and parts that the lesson page knows. A lesson that uses another one does not open at all. */
const page = readFileSync("src/app/learn/[language]/[level]/[lesson]/page.tsx", "utf8");
const parts = new Set(page.slice(page.indexOf("const components = {"), page.indexOf("  table:")).match(/\b[A-Z]\w+/g));

const problems: string[] = [];
/** Bash programs that the course shows as good ones must also satisfy shellcheck. */
function lint(language: string, where: string, code: string) {
  if (language !== "bash") return;
  const r = spawnSync("shellcheck", ["-s", "bash", "-S", "warning", "-f", "gcc", "-"], { input: code, encoding: "utf8" });
  ok(r.status === 0, `${where}: shellcheck: ${r.stdout || r.error?.message}`);
}
let checks = 0;
const ok = (good: boolean, say: string) => { checks++; if (!good) problems.push(say); };

async function prints(l: Lesson, where: string, code: string, stdin: string, output?: string, allowWarnings = false) {
  const r = await runner.run({ language: l.language, code, stdin });
  if (!allowWarnings) lint(l.language, where, code);
  ok(r.status === "ok", `${where}: ${r.status} ${r.diagnostics.map((d) => `${d.line}: ${d.message}`).join("; ")} ${r.stderr}`);
  if (!allowWarnings) ok(r.diagnostics.length === 0, `${where}: compiler warning: ${r.diagnostics.map((d) => d.message).join("; ")}`);
  if (output !== undefined) ok(normalizeOutput(r.stdout) === normalizeOutput(output), `${where}: prints ${JSON.stringify(r.stdout)}, lesson says ${JSON.stringify(output)}`);
  return r.stdout;
}

async function question(l: Lesson, where: string, q: Question) {
  for (const t of [q.prompt, q.explain, ...(q.type === "choice" ? q.options.flatMap((o) => [o.text, o.why ?? ""]) : [q.hint])]) {
    ok(t.split("`").length % 2 === 1 && t.split("`").every((p, i) => i % 2 === 1 || p.split("**").length % 2 === 1), `${where}: a backtick or ** is not closed: ${t}`);
  }
  if (q.type === "choice") {
    ok(q.options.filter((o) => o.correct).length === 1, `${where}: needs exactly one correct option`);
    ok(q.options.every((o) => o.correct || o.why), `${where}: every wrong option needs a "why"`);
  }
  const answer = q.type === "choice" ? String(q.options.findIndex((o) => o.correct)) : q.type === "bug" ? String(q.line) : reveal(q);
  ok(grade(q, answer).correct, `${where}: its own answer is marked wrong`);
  // A student cannot send an empty answer, so a program that prints nothing needs another kind of question.
  if (q.type === "output") ok(q.answer.trim() !== "", `${where}: the answer is empty, and an empty answer cannot be sent`);
  if (q.type === "output") await prints(l, where, q.code, q.stdin, q.answer);
  if (q.type === "bug") ok(q.line >= 1 && q.line <= q.code.trimEnd().split("\n").length, `${where}: bug line is outside the code`);
  if (q.type === "blank" && q.code) {
    ok(q.code.includes("____"), `${where}: code has no ____ gap`);
    const outputs = new Set<string>();
    for (const a of q.accept) outputs.add(await prints(l, `${where} (${a})`, q.code.replace("____", a), q.stdin));
    ok(outputs.size === 1, `${where}: accepted answers behave differently: ${JSON.stringify([...outputs])}`);
  }
  if (q.type === "order" && (l.language === "python" || l.language === "bash")) await prints(l, where, q.lines.join("\n"), q.stdin);
  // Rust: lines of a function body go into a main. Lines of their own fns get an empty main after them. Unused names are allowed here.
  if (q.type === "order" && l.language === "rust" && q.lines.some((x) => /[;{}]\s*$/.test(x.trim()))) {
    const body = q.lines.join("\n");
    const outside = q.lines.some((x) => /^(pub )?(fn|struct|enum|impl|trait|use|mod|const) /.test(x));
    await prints(l, where, `#![allow(unused)]\n${/fn main\(\)/.test(body) ? body : outside ? `${body}\nfn main() {}` : `fn main() {\n${body}\n}`}`, q.stdin);
  }
  if (q.type === "order" && !["python", "bash", "rust"].includes(l.language) && q.lines.some((x) => x.trim().endsWith(";"))) {
    const body = q.lines.join("\n");
    // Lines that belong outside of a function (a namespace, a type, a header) get an empty main after them.
    const outside = l.language === "cpp" && (/^(namespace|#)/.test(q.lines[0].trim()) || q.lines.some((x) => /^\w[\w:<>]* \w+\(.*\) \{$/.test(x)));
    await prints(l, where, body.includes("int main") ? body : outside ? `#include <iostream>\n#include <string>\n#include <vector>\n${body}\nint main() {\nreturn 0;\n}` : l.language === "cpp" ? `#include <algorithm>\n#include <cmath>\n#include <iostream>\n#include <map>\n#include <string>\n#include <vector>\nint main() {\n${body}\nreturn 0;\n}` : `#include <stdio.h>\nint main(void) {\n${body}\nreturn 0;\n}`, q.stdin);
  }
}

async function lesson(l: Lesson) {
  const at = `${l.language}/${l.level}/${l.id}`;
  ok(JSON.stringify(l.steps.map((s) => s.id)) === JSON.stringify(STEPS), `${at}: steps must be ${STEPS.join(", ")}`);
  const mdx = l.steps.map((s) => s.mdx).join("\n");
  for (const s of l.steps) {
    try {
      const js = String(await compile(s.mdx, { remarkPlugins: [remarkGfm] }));
      for (const [, name] of js.matchAll(/_missingMdxReference\("(\w+)"/g)) ok(parts.has(name), `${at}: <${name}> is not registered in the lesson page`);
      checks++;
    } catch (e) { ok(false, `${at}: step "${s.id}" does not compile: ${(e as Error).message}`); }
  }
  const used = (tag: string, attr: string) => [...mdx.matchAll(new RegExp(`<${tag}\\s+${attr}="([^"]+)"`, "g"))].map((m) => m[1]);
  const same = (a: string[], b: string[], what: string) => {
    for (const x of b.filter((y) => !a.includes(y))) ok(false, `${at}: ${what} "${x}" is written but never shown`);
    for (const x of a.filter((y) => !b.includes(y))) ok(false, `${at}: ${what} "${x}" is shown but does not exist`);
    ok(new Set(a).size === a.length, `${at}: a ${what} is shown twice`);
  };
  same(used("Ask", "id"), l.asks.map((q) => q.id), "question");
  same(used("Exercise", "id"), l.exercises.map((e) => e.id), "exercise");
  for (const n of [...used("Code", "name"), ...used("Trace", "name"), ...used("Talk", "name")]) ok(n === "example" || n in l.demos, `${at}: program "${n}" does not exist`);
  for (const tag of ["Read", "OwnWords", "Check", "Finish"]) ok(mdx.includes(`<${tag} />`), `${at}: <${tag} /> is missing`);
  const ids = [...l.asks, ...l.check, ...l.exercises].map((x) => x.id);
  ok(new Set(ids).size === ids.length, `${at}: two items share an id`);
  for (const list of [l.asks, l.check]) ok(new Set(list.map((q) => q.prompt)).size === list.length, `${at}: two questions have the same text`);

  const count = l.exampleCode.split("\n").length;
  for (const n of Object.keys(l.example.lines)) ok(Number(n) <= count && !!l.exampleCode.split("\n")[Number(n) - 1].trim(), `${at}: explanation for empty line ${n}`);
  l.exampleCode.trimEnd().split("\n").forEach((x, i) => ok(!!(l.example.lines[String(i + 1)] || usualLine(x, l.language)), `${at}: line ${i + 1} of the example has no explanation: ${x.trim()}`));
  await prints(l, `${at} example`, l.exampleCode, l.example.stdin, l.example.output);
  for (const [n, d] of Object.entries(l.demos)) {
    if (!d.fails) { await prints(l, `${at} demo ${n}`, l.demoCode[n], d.stdin, d.output, d.warns); continue; }
    const r = await runner.run({ language: l.language, code: l.demoCode[n], stdin: "" });
    const e = explainRun(r)[0];
    ok((l.language === "bash" || ["compile_error", "runtime_error", "timeout", "output_limit"].includes(r.status)) && e?.mistake === d.fails, `${at} demo ${n}: should fail with "${d.fails}", got ${r.status} "${e?.mistake}"`);
  }
  for (const q of [...l.asks, ...l.check]) await question(l, `${at} question ${q.id}`, q);

  for (const e of l.exercises) {
    const where = `${at} exercise ${e.id}`;
    const v = await judge(l.language, l.solutions[e.id], e);
    lint(l.language, where, l.solutions[e.id]);
    ok(v.status === "passed", `${where}: the solution fails: ${JSON.stringify(v)}`);
    ok(v.explanations.length === 0, `${where}: the solution has warnings`);
    const s = await judge(l.language, l.starters[e.id], e);
    ok(e.broken ? s.status === "compile_error" : ["failed", "rule"].includes(s.status), `${where}: the starter code must ${e.broken ? "not compile" : "compile and not pass"} (got ${s.status})`);
    ok(e.tests.some((t) => !t.hidden), `${where}: needs a sample test`);
    if (e.tests.some((t) => t.stdin)) ok(e.tests.length >= 3 && e.tests.some((t) => t.hidden), `${where}: a program with input needs three tests, one of them hidden`);
  }
}

async function task(t: Task) {
  const at = `${t.language}/${t.level}/tasks/${t.id}`;
  ok(order.has(`${t.language}/${t.level}/${t.after}`), `${at}: "${t.after}" is not a lesson`);
  ok(!existsSync(path.join(root, t.language, t.level, t.id)), `${at}: a lesson has the same id`);
  ok(new Set(t.stages.map((s) => s.id)).size === t.stages.length, `${at}: two stages share an id`);
  if (t.kind === "challenge") ok(t.stages.length === 1 && t.stages[0].wrong.length >= 2 && t.rules.length > 0, `${at}: a challenge needs one stage, rules and two wrong versions`);
  for (const x of [...t.context, ...t.rules, ...Object.values(t.debrief).flatMap((d) => typeof d === "string" ? [d] : d.map((o) => typeof o === "string" ? o : o.text)), ...t.stages.flatMap((s) => [s.story, s.task, s.solutionNotes, ...s.hints])]) ok(x.split("`").length % 2 === 1, `${at}: a backtick is not closed: ${x}`);
  let before = t.starter;
  for (const s of t.stages) {
    const where = `${at} stage ${s.id}`;
    const v = await judge(t.language, s.solution, s);
    lint(t.language, where, s.solution);
    ok(v.status === "passed" && !v.explanations.length, `${where}: the solution fails or warns: ${JSON.stringify(v)}`);
    const b = await judge(t.language, before, s);
    ok(["failed", "rule"].includes(b.status), `${where}: the code from before must compile and not pass (got ${b.status})`);
    ok(s.tests.length >= 3 && s.tests.some((x) => x.hidden) && s.tests.some((x) => !x.hidden), `${where}: needs three tests, one hidden and one visible`);
    for (const w of s.wrong) {
      ok(s.solution.split(w.find).length === 2, `${where}: "${w.find}" must be in the solution exactly once`);
      const r = await judge(t.language, s.solution.replace(w.find, () => w.put), s);
      ok(r.status === "failed", `${where}: the tests do not catch "${w.why}" (got ${r.status})`);
    }
    before = s.solution;
  }
}

const root = path.join(process.cwd(), "content");
const order = new Map<string, number>();
languagesSchema.parse(parse(readFileSync(path.join(root, "maps", "languages.yaml"), "utf8")));
for (const f of readdirSync(path.join(root, "maps")).filter((x) => x !== "languages.yaml")) {
  const c = courseSchema.parse(parse(readFileSync(path.join(root, "maps", f), "utf8")));
  c.modules.flatMap((m) => m.lessons).forEach((l, i) => {
    ok(!order.has(`${c.language}/${c.level}/${l.id}`), `${f}: lesson ${l.id} is listed twice`);
    order.set(`${c.language}/${c.level}/${l.id}`, i);
  });
}
/** Lesson ids given on the command line. Without any, every lesson is checked. */
const only = part === null ? process.argv.slice(2) : [];
let lessons = 0;
for (const language of LANGUAGES) for (const level of ["beginner", "intermediate", "advanced"]) {
  const dir = path.join(root, language, level);
  if (!existsSync(dir)) continue;
  for (const id of readdirSync(dir).filter((x) => (!only.length || only.includes(x)) && mine())) {
    const key = `${language}/${level}/${id}`;
    try {
      const l = readLesson(language, level, id);
      if (!l) continue;
      lessons++;
      ok(l.id === id, `${key}: id does not match its folder`);
      ok(order.has(key), `${key}: not in the course map`);
      for (const r of l.requires) ok((order.get(`${language}/${level}/${r}`) ?? Infinity) < order.get(key)!, `${key}: needs "${r}", which is not taught before it`);
      await lesson(l);
    } catch (e) {
      ok(false, `${key}: ${(e as Error).message}`);
    }
  }
}
let tasks = 0;
for (const language of LANGUAGES) for (const level of ["beginner", "intermediate", "advanced"]) {
  try { for (const t of getTasks(language, level)) if (!only.length || only.includes(t.id) || only.includes("tasks")) if (mine()) { tasks++; await task(t); } }
  catch (e) { ok(false, `${language}/${level}/tasks: ${(e as Error).message}`); }
}
// The programs on the home page are recordings. They must still match what really happens.
const saved = (f: string) => JSON.parse(readFileSync(path.join(root, "demo", f), "utf8"));
const again = "is out of date. Run: npx tsx scripts/demo.mts";
if (!part) ok(JSON.stringify(saved("demos.json")) === JSON.stringify(await makeDemos()), `content/demo/demos.json ${again}`);
if (!part) ok(JSON.stringify(saved("mistakes.json").map((m: { say: string; why: string; fix: string; line: number }) => [m.say, m.why, m.fix, m.line])) === JSON.stringify((await makeMistakes()).map((m) => [m.say, m.why, m.fix, m.line])), `content/demo/mistakes.json ${again}`);

for (const p of problems) console.error("✗ " + p);
console.log(`${lessons} lesson(s), ${tasks} task(s), ${checks} checks, ${problems.length} problem(s)`);
process.exit(problems.length ? 1 : 0);
