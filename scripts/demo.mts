/**
 * Makes the data for the home page by really running the programs:
 *   npx tsx scripts/demo.mts
 * `npm run check:content` fails when the saved data no longer matches.
 */
import { execFileSync, spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { homedir, tmpdir } from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import type { Demo, Mistake } from "../src/lib/content/demo";
import { explainRun } from "../src/lib/diagnostics/explain";
import { runner, type Language, type TraceStep, type TraceValue } from "../src/lib/runner";

const DIR = path.join(process.cwd(), "content", "demo");
const value = (s: TraceStep, name: string) => s.frames.at(-1)!.vars.find((v) => v.name === name)?.value;
const text = (s: TraceStep, name: string) => value(s, name)?.text ?? "?";

/** One plain sentence for the line that runs next. Numbers come from the real run. */
function sentence(line: string, s: TraceStep, next?: TraceStep): string {
  const src = line.trim();
  const total = Number(text(s, "total"));
  if (/prices.*=.*120/.test(src)) return "Store three prices in memory: 120, 45 and 80.";
  if (/total ?= ?0;?$/.test(src)) return "Make a place called total, and put 0 in it.";
  if (src.startsWith("for")) {
    const inside = next && next.line === s.line + 1;
    if (!inside) return "There are no more prices, so the loop ends.";
    const first = total === 0;
    return first ? "Take the first price." : "Go on to the next price.";
  }
  if (/total (\+= price|= total \+ price)|total=\$\(\(total \+ price\)\)/.test(src)) {
    const i = value(s, "i") ? Number(text(s, "i")) : -1;
    const price = i >= 0 ? value(s, "prices")!.children![i].value.text : text(s, "price");
    return `Add ${price} to the total.`;
  }
  if (src.startsWith("if")) return `Is ${total} more than 200? ${total > 200 ? "Yes." : "No."}`;
  if (/- ?=? ?20/.test(src)) return "Then the customer gets 20 off.";
  if (/printf|cout|print\(|println!|^echo/.test(src)) return "Show the result on the screen.";
  if (/^return|^}/.test(src)) return "Everything went well. The program ends.";
  throw new Error(`No sentence for: ${src}`);
}

const strip = (v: TraceValue): TraceValue => ({ type: v.type, text: v.text, ...(v.children && { children: v.children.map((c) => ({ name: c.name, value: strip(c.value) })) }) });

export async function makeDemos(): Promise<Demo[]> {
  const out: Demo[] = [];
  for (const [language, name, ext] of [["c", "C", "c"], ["cpp", "C++", "cpp"], ["python", "Python", "py"], ["bash", "Bash", "sh"]] as [Language, string, string][]) {
    const code = readFileSync(path.join(DIR, "bill", `bill.${ext}`), "utf8");
    const t = await runner.trace({ language, code, stdin: "" });
    if (t.end.kind !== "exit" || t.stdout !== "Please pay 225\n") throw new Error(`The ${name} demo went wrong: ${JSON.stringify(t.end)} ${t.stdout}`);
    const lines = code.split("\n");
    // The closing brace is a step for the debugger, but says nothing to a reader.
    const steps = t.steps.filter((s) => !["}", "done", "fi"].includes(lines[s.line - 1].trim()))
      .map((s) => ({ ...s, frames: s.frames.map((f) => ({ ...f, vars: f.vars.map((v) => ({ ...v, value: strip(v.value) })) })) }));
    const say = steps.map((s, i) => sentence(lines[s.line - 1], s, steps[i + 1]));
    say.push("Done. The customer pays 225.");
    out.push({ language, name, code, trace: { ...t, steps, diagnostics: [] }, say });
  }
  // Rust has no step view: the program is shown with what it really printed.
  const rust = readFileSync(path.join(DIR, "bill", "bill.rs"), "utf8");
  const r = await runner.run({ language: "rust", code: rust, stdin: "" });
  if (r.status !== "ok" || r.stdout !== "Please pay 225\n") throw new Error(`The Rust demo went wrong: ${r.status} ${r.stdout}`);
  out.push({ language: "rust", name: "Rust", code: rust, output: r.stdout, say: [] });
  return out;
}

const BROKEN = [
  { title: "C: a forgotten semicolon", code: '#include <stdio.h>\n\nint main(void) {\n    int age = 25\n    printf("%d\\n", age);\n    return 0;\n}\n' },
  { title: "C: one = instead of two", code: '#include <stdio.h>\n\nint main(void) {\n    int age = 25;\n    if (age = 18)\n        printf("You are 18\\n");\n    return 0;\n}\n' },
  { title: "C: one step too far", code: '#include <stdio.h>\n\nint main(void) {\n    int marks[3] = {70, 85, 90};\n    for (int i = 0; i <= 3; i++)\n        printf("%d\\n", marks[i]);\n    return 0;\n}\n' },
];

/** The same kind of help in the other languages. The original message comes from the real tool. */
const OTHERS: { title: string; language: Language; code: string }[] = [
  { title: "Python: a missing colon", language: "python", code: 'prices = [120, 45, 80]\ntotal = 0\n\nfor price in prices\n    total = total + price\n\nprint("Please pay", total)\n' },
  { title: "Bash: spaces around =", language: "bash", code: '#!/bin/bash\ntotal = 0\necho "Please pay $total"\n' },
  { title: "Rust: a value that moved", language: "rust", code: 'fn main() {\n    let prices = vec![120, 45, 80];\n    let saved = prices;\n    println!("{}", prices[0]);\n    println!("{}", saved[0]);\n}\n' },
];

/** What the tool itself prints, run outside the sandbox like a learner would on their own computer. */
function rawMessage(language: Language, code: string): string {
  const dir = mkdtempSync(path.join(tmpdir(), "loopwise-demo-"));
  try {
    const file = { python: "main.py", bash: "main.sh", rust: "main.rs" }[language as "python"];
    writeFileSync(path.join(dir, file), code);
    const env = { PATH: `/usr/bin:/bin:${path.join(homedir(), ".cargo", "bin")}`, HOME: homedir(), LANG: "C.UTF-8", TERM: "dumb" } as unknown as NodeJS.ProcessEnv;
    const [cmd, args] = language === "rust" ? ["rustc", ["--edition", "2021", "--color", "never", file]] : language === "bash" ? ["bash", [file]] : ["python3", ["-B", file]];
    const r = spawnSync(cmd, args as string[], { cwd: dir, env, encoding: "utf8" });
    return r.stderr.replaceAll(dir + "/", "").trim().split("\n").slice(0, 26).join("\n");
  } finally { rmSync(dir, { recursive: true, force: true }); }
}

export async function makeMistakes(): Promise<Mistake[]> {
  const out: Mistake[] = [];
  for (const b of BROKEN) {
    const e = explainRun(await runner.run({ language: "c", code: b.code, stdin: "" }))[0];
    if (!e?.line) throw new Error(`No explanation for "${b.title}"`);
    const dir = mkdtempSync(path.join(tmpdir(), "loopwise-demo-"));
    try {
      writeFileSync(path.join(dir, "main.c"), b.code);
      const env = { PATH: "/usr/bin", LANG: "C.UTF-8", ASAN_OPTIONS: "color=never" } as unknown as NodeJS.ProcessEnv;
      const gcc = spawnSync("gcc", ["-std=c17", "-g", "-Wall", "-Wextra", "-fsanitize=address", "main.c", "-o", "main"], { cwd: dir, env, encoding: "utf8" });
      let raw = gcc.stderr;
      if (gcc.status === 0 && !raw.trim()) {
        try { execFileSync("./main", { cwd: dir, env, stdio: "pipe" }); } catch (x) { raw = String((x as { stderr: Buffer }).stderr); }
      }
      out.push({ title: b.title, code: b.code, line: e.line, raw: raw.replaceAll(dir + "/", "").trim().split("\n").slice(0, 26).join("\n"), say: e.title, why: e.why, fix: e.fix });
    } finally { rmSync(dir, { recursive: true, force: true }); }
  }
  for (const b of OTHERS) {
    const e = explainRun(await runner.run({ language: b.language, code: b.code, stdin: "" }))[0];
    if (!e?.line) throw new Error(`No explanation for "${b.title}"`);
    out.push({ title: b.title, language: b.language, code: b.code, line: e.line, raw: rawMessage(b.language, b.code), say: e.title, why: e.why, fix: e.fix });
  }
  return out;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  writeFileSync(path.join(DIR, "demos.json"), JSON.stringify(await makeDemos(), null, 1) + "\n");
  writeFileSync(path.join(DIR, "mistakes.json"), JSON.stringify(await makeMistakes(), null, 1) + "\n");
  console.log("Saved content/demo/demos.json and mistakes.json");
}
