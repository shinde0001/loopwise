import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { act, DESK, lineOf, PARTS_CPP, reached, repair, REPAIRS, ride, WHOLE_CPP, without, type Act } from "@/components/lesson/cppbegin";
import { explainRun } from "@/lib/diagnostics/explain";
import { runner } from "@/lib/runner";

const run = (code: string) => runner.run({ language: "cpp", code, stdin: "" });

describe("the practice cabin", () => {
  it("brings the guests up only when every step is there and in order", () => {
    const good = ride(["Open the doors", "Let the guests in", "Close the doors", "Go up", "Open the doors", "Let the guests out"]);
    expect(good).toMatchObject({ good: true, danger: false, empty: false });
    expect(ride(["Open the doors", "Let the guests in", "Go up", "Let the guests out"])).toMatchObject({ good: false, danger: true });
    expect(ride(["Let the guests in", "Go up"])).toMatchObject({ good: false, danger: false, empty: true });
    expect(ride(["Open the doors", "Let the guests in", "Close the doors", "Go up", "Let the guests out"]).good).toBe(false);
  });
  it("says one thing for every instruction", () => expect(ride(["Go up", "Go up", "Close the doors", "Let the guests in"]).log).toHaveLength(4));
});

it("every part that is taken away gives the message of the real compiler", async () => {
  expect((await run(WHOLE_CPP)).stdout).toBe("Wind: calm\nOpen\n");
  for (const p of PARTS_CPP) {
    expect(WHOLE_CPP.split(p.cut), p.id).toHaveLength(2);
    const r = await run(without(p.id));
    if (p.says) { expect(r.status, p.id).toBe("compile_error"); expect(r.diagnostics[0].message).toBe(p.says); }
    else { expect(r.status, p.id).toBe("ok"); expect(r.diagnostics).toEqual([]); expect(r.stdout).toBe(p.shows); }
  }
}, 60_000);

it("the build desk behaves like a real folder with g++", () => {
  const dir = mkdtempSync(path.join(tmpdir(), "cppbegin-"));
  const text = (line: string) => `#include <iostream>\n\nint main() {\n${line}\n    return 0;\n}\n`;
  const save = (line: string) => writeFileSync(path.join(dir, "main.cpp"), text(line));
  const compile = () => spawnSync("g++", ["main.cpp", "-o", "board"], { cwd: dir }).status;
  try {
    save(DESK.file); expect(compile()).toBe(0);
    let d = DESK;
    const todo: Act[] = ["word", "start", "compile", "start", "save", "start", "compile", "start", "semicolon", "word", "save", "compile", "start", "semicolon", "save", "compile", "start"];
    for (const a of todo) {
      d = act(d, a);
      if (a === "save") save(lineOf(d.word, d.semicolon));
      if (a === "compile") expect(compile() === 0).toBe(!d.say.startsWith("error"));
      if (a === "start") expect(spawnSync(path.join(dir, "board")).stdout.toString()).toBe(`${d.screen}\n`);
    }
    expect(d.screen).toBe("Closed");
  } finally { rmSync(dir, { recursive: true, force: true }); }
}, 60_000);

it("the goals of the build desk can all be reached, and not by accident", () => {
  const play = (list: Act[]) => {
    let d = DESK, failed = false;
    const goals = new Set<string>();
    for (const a of list) { reached(d, a, failed).forEach((g) => goals.add(g)); if (a === "compile") failed = !d.file.endsWith(";"); d = act(d, a); }
    return [...goals].sort();
  };
  expect(play(["start", "save", "compile", "start"])).toEqual([]);
  expect(play(["word", "save", "compile", "start"])).toEqual(["open"]);
  expect(play(["word", "save", "start"])).toEqual(["stale"]);
  expect(play(["word", "compile", "start"])).toEqual(["unsaved"]);
  expect(play(["semicolon", "save", "compile", "start"])).toEqual(["failed", "stale"]);
});

it("the repair desk shows real messages, and every repair works", async () => {
  for (const { name, rounds } of REPAIRS) for (const [i, r] of rounds.entries()) {
    const real = await run(r.code), d = real.diagnostics[0];
    expect(`main.cpp:${d.line}:${d.column}: ${d.severity}: ${d.message}`, name).toBe(r.message);
    expect(r.code.split("\n")[r.line - 1].trim(), name).not.toBe("");
    const fixed = repair(r);
    if (i < rounds.length - 1) expect(fixed).toBe(rounds[i + 1].code);
    else { const ok = await run(fixed); expect(ok.status, name).toBe("ok"); expect(ok.diagnostics).toEqual([]); }
  }
}, 60_000);

it.each([
  ["undeclared-name", WHOLE_CPP.replace("cout", "cuot")], ["undeclared-name", WHOLE_CPP.replace("cout", "Cout")],
  ["unbalanced-braces", without("brace")], ["unbalanced-braces", `${WHOLE_CPP}}\n`],
  ["stray-character", WHOLE_CPP.replace('"Open\\n"', "“Open\\n”")],
  ["char-quotes", WHOLE_CPP.replace('"Open\\n"', "'Open\\n'")],
  ["wrong-arrows", WHOLE_CPP.replace("<< \"Open", "< \"Open")],
  ["quote-inside-text", WHOLE_CPP.replace("Open", 'Say "Open" now')],
])("explains a first mistake: %s", async (mistake, code) => {
  expect(explainRun(await run(code))[0].mistake).toBe(mistake);
}, 30_000);
