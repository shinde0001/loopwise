import { execFileSync, spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { expect, it } from "vitest";
import { CALLS, desk, DESK_COMMANDS, DESK_START, deskFiles, type DeskOrder, deskStale, HOMES, lookup, lookupProgram, MAKES, MODE_USES, modeProgram, modeResult, type ModeUse, placesProgram, placesVerdict, USINGS } from "@/components/lesson/cppifiles";
import { explainRun } from "@/lib/diagnostics/explain";
import { runner } from "@/lib/runner";

const run = (code: string) => runner.run({ language: "cpp", stdin: "", code });

it("the pieces work or fail as with the real compiler, for all 18 places", async () => {
  for (const type of HOMES) for (const body of HOMES) for (const once of [true, false]) {
    const p = { type, body, once }, v = placesVerdict(p), r = await run(placesProgram(p));
    const first = r.diagnostics.find((d) => d.severity === "error")?.message ?? "";
    if (v === "good" || v === "elsewhere") expect(r, JSON.stringify(p)).toMatchObject({ status: "ok", stdout: "calm\n", diagnostics: [] });
    else {
      expect(r.status, JSON.stringify(p)).toBe("compile_error");
      expect(first, JSON.stringify(p)).toMatch({ unknown: /‘Wind’ does not name a type/, twice: /redefinition of ‘struct Wind’/, link: /multiple definition of 'is_calm\(Wind const&\)'/ }[v]);
    }
  }
}, 120_000);

it("the building desk does what g++ does", () => {
  const dir = mkdtempSync(path.join(tmpdir(), "desk-"));
  try {
    let d = DESK_START;
    const write = () => { for (const [n, text] of Object.entries(deskFiles(d))) writeFileSync(path.join(dir, n), text); };
    write();
    const orders: DeskOrder[] = ["start", "link", "main.o", "half", "link", "report.o", "link", "start", "source", "start", "report.o", "start", "link", "start",
      "header", "start", "report.o", "link", "start", "main.o", "link", "start", "half", "start", "link", "start", "source", "header", "main.o", "link", "start"];
    for (const order of orders) {
      const mine = desk(d, order);
      d = mine.desk;
      const command = DESK_COMMANDS[order];
      if (!command) { write(); continue; }
      const real = spawnSync("bash", ["-c", command], { cwd: dir, encoding: "utf8" });
      expect(real.status !== 0, `${order}: ${real.stderr}`).toBe(mine.failed);
      if (order === "start" && !mine.failed) expect(real.stdout.trim()).toBe(mine.out);
      else if (mine.failed) for (const part of mine.out.split(": ")[0].split(", ")) if (part !== "No such file or directory") expect(real.stderr).toContain(part);
      const there = execFileSync("ls", { cwd: dir, encoding: "utf8" }).split("\n");
      expect([there.includes("main.o"), there.includes("report.o"), there.includes("control")]).toEqual([d.main !== null, !!d.report, !!d.program]);
    }
    expect(deskStale(d)).toEqual({ "main.o": false, "report.o": true });
  } finally { rmSync(dir, { recursive: true }); }
}, 120_000);

it("finds the same function as the compiler, for all 30 programs", async () => {
  for (const global of [true, false]) for (const using of USINGS) for (const call of CALLS) {
    const l = { global, using, call }, mine = lookup(l), r = await run(lookupProgram(l));
    if (typeof mine === "number") expect(r, JSON.stringify(l)).toMatchObject({ status: "ok", stdout: `${mine}\n`, diagnostics: [] });
    else expect(r.diagnostics[0]?.message, JSON.stringify(l)).toMatch(mine === "ambiguous" ? /ambiguous/ : /not (been )?declared|not a member/);
  }
}, 180_000);

it("allows, warns and refuses like the compiler, for all 25 uses of an enum class", async () => {
  for (const make of MAKES) for (const use of Object.keys(MODE_USES) as ModeUse[]) {
    const mine = modeResult({ make, use }), r = await run(modeProgram({ make, use }));
    if (!mine.refused) {
      expect(r.status, modeProgram({ make, use })).toBe("ok");
      expect(r.stdout.trim()).toBe(mine.out);
      expect(r.diagnostics.filter((d) => d.severity === "warning").map((d) => d.message)).toEqual(mine.warns ? ["enumeration value ‘normal’ not handled in switch"] : []);
    } else expect(r.diagnostics.find((d) => d.severity === "error")?.message).toMatch({ name: /‘slow’ was not declared/, number: /cannot convert ‘int’ to ‘Mode’/, print: /no match for ‘operator<<’/, compare: /no match for ‘operator==’/ }[mine.refused]);
  }
}, 180_000);

const hpp = (text: string, cpp: string, main = "int main() {\nreturn f(1);\n}") => `// file: a.hpp\n${text}\n// file: a.cpp\n#include "a.hpp"\n${cpp}\n// file: main.cpp\n#include "a.hpp"\n${main}\n`;
const mode = "enum class Mode { stopped, slow };\nint main() {\n";
it.each([
  ["defined-twice", hpp("int f(int x) {\nreturn x;\n}", "")], ["defined-twice", hpp("int f(int x);", "int f(int x) {\nreturn x;\n}\nint main() {\nreturn 0;\n}")],
  ["missing-definition", hpp("int f(int x);", "int f(double x) {\nreturn x > 1;\n}")], ["missing-definition", hpp("namespace n { int f(int x); }", "int f(int x) {\nreturn x;\n}", "int main() {\nreturn n::f(1);\n}")],
  ["type-twice", hpp("struct A { int x = 0; };", "#include \"a.hpp\"", "int main() {\nreturn 0;\n}")],
  ["overload-by-return", hpp("int f(int x);", "double f(int x) {\nreturn x;\n}")],
  ["missing-header", "// file: main.cpp\n#include \"b.hpp\"\nint main() {\nreturn 0;\n}\n"], ["missing-include", hpp("std::string g(int x);", "", "int main() {\nreturn 0;\n}")],
  ["incomplete-type", "struct Car;\nint main() {\nCar c;\nreturn 0;\n}"], ["missing-qualifier", "namespace n { int f() { return 0; } }\nint main() {\nreturn f();\n}"],
  ["not-a-member", "namespace n { int f() { return 0; } }\nint main() {\nreturn n::g();\n}"], ["undeclared-name", "int main() {\nreturn n::g();\n}"],
  ["ambiguous-name", "#include <algorithm>\nusing namespace std;\nint count = 0;\nint main() {\nreturn count;\n}"],
  ["ambiguous-call", "namespace a { int f() { return 0; } }\nnamespace b { int f() { return 0; } }\nusing namespace a;\nusing namespace b;\nint main() {\nreturn f();\n}"],
  ["enum-conversion", `${mode}Mode m = 1;\nreturn m == Mode::slow;\n}`], ["enum-conversion", `${mode}int n = Mode::slow;\nreturn n;\n}`], ["not-a-member", `${mode}return Mode::fast == Mode::slow;\n}`],
  ["missing-qualifier", `${mode}return slow == Mode::slow;\n}`], ["enum-name-twice", "enum A { red, green };\nenum B { red };\nint main() {\nreturn green;\n}"],
])("explains %s", async (mistake, code) => {
  const found = explainRun(await run(code));
  expect(found[0]?.mistake, JSON.stringify(found)).toBe(mistake);
}, 60_000);
