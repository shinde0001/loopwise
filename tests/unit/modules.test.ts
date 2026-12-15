import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { expand, feesH, KINDS, link, linkProgram, makefile, makeRules, pasteProgram, pasteVerdict, runMake, SOURCES, type Kind, type Paste, type Times } from "@/components/lesson/modules";
import { explainRun } from "@/lib/diagnostics/explain";
import { runner } from "@/lib/runner";
import { filesProblem, splitFiles, wholeLine } from "@/lib/runner/files";
import { parseGcc, pointAtUnfinishedLine } from "@/lib/runner/local";

const run = (code: string, stdin = "") => runner.run({ language: "c", code, stdin });
/** A program of three files. Line 11 is `return amount * rate / 100;` (line 4 of fees.c). */
const FEES = `// file: fees.h
#ifndef FEES_H
#define FEES_H
int fee(int amount);
#endif
// file: fees.c
#include "fees.h"
static int rate = 2;

int fee(int amount) {
    return amount * rate / 100;
}
// file: main.c
#include <stdio.h>
#include "fees.h"

int main(void) {
    printf("%d\\n", fee(500));
    return 0;
}
`;

describe("one text, many files", () => {
  it("splits only when the first line is a mark", () => {
    expect(splitFiles("#include <stdio.h>\n// file: x.c\n")).toBeNull();
    expect(splitFiles("// file: notes.txt\nhello")).toBeNull();
    const f = splitFiles(FEES)!;
    expect(f.map((x) => [x.name, x.first])).toEqual([["fees.h", 2], ["fees.c", 7], ["main.c", 14]]);
    expect(f[1].text.split("\n")[4]).toBe("    return amount * rate / 100;");
    expect(FEES.split("\n")[wholeLine(f, "/work/fees.c", 5)! - 1]).toBe("    return amount * rate / 100;");
    expect(wholeLine(f, "/usr/include/stdio.h", 3)).toBeUndefined();
    expect(filesProblem([...f, f[0]])).toMatch(/two files are called fees.h/);
    expect(filesProblem([f[0]])).toMatch(/no \.c file/);
  });

  it("builds every .c file and links them", async () => {
    expect(await run(FEES)).toMatchObject({ status: "ok", stdout: "10\n", diagnostics: [] });
  });

  it("a program of one file is still one main.c", async () => {
    const r = await run("// a comment first\n#include <stdio.h>\nint main(void) { printf(\"%d\", __LINE__); return 0; }");
    expect(r).toMatchObject({ status: "ok", stdout: "3" });
  });

  it("compile errors name the file and count lines in the whole text", async () => {
    const r = await run(FEES.replace("rate / 100;", "rate / 100"));
    expect(r.status).toBe("compile_error");
    expect(r.diagnostics[0]).toMatchObject({ file: "fees.c", line: 11 });
    expect(explainRun(r)[0]).toMatchObject({ mistake: "missing-semicolon", line: 11 });
    // A mistake in the header is reported in the header, even though main.c included it.
    const h = await run(FEES.replace("int fee(int amount);", "int fee(in amount);"));
    expect(h.diagnostics[0]).toMatchObject({ file: "fees.h", line: 4 });
  });

  it("a missing ; is never moved back into the file before", () => {
    const code = "// file: a.c\nint x = 1\n// file: b.c\n\nint y = 2;";
    const d = pointAtUnfinishedLine([{ severity: "error", message: "expected ';' before 'int'", line: 5, column: 1 }], code);
    expect(d[0].line).toBe(5);
  });

  it("linker messages name the file and line", async () => {
    const twice = await run(FEES.replace("static int rate = 2;", "int rate = 2;").replace("#include \"fees.h\"\n\n", "#include \"fees.h\"\nint rate = 3;\n"));
    expect(twice.diagnostics).toEqual([{ severity: "error", message: "multiple definition of 'rate'", line: 16, file: "main.c" }]);
    expect(explainRun(twice)[0]).toMatchObject({ mistake: "defined-twice", line: 16 });
    // rate stays static in fees.c, so main.c cannot reach it.
    const hidden = await run(FEES.replace("#include \"fees.h\"\n\n", "#include \"fees.h\"\nextern int rate;\n").replace("fee(500)", "fee(500) + rate"));
    expect(hidden.diagnostics).toEqual([{ severity: "error", message: "undefined reference to 'rate'", line: 18, file: "main.c" }]);
  });

  it("sanitizer reports point at the line in the whole text", async () => {
    const asan = await run(FEES.replace("return amount * rate / 100;", "int *p = &amount;\n    return p[1];"));
    expect(asan.status).toBe("runtime_error");
    expect(asan.stderr).toMatch(/at line 12 \(fees\.c, line 6\)/);
    expect(explainRun(asan)[0].line).toBe(12);
    const ub = await run(FEES.replace("rate / 100", "rate * 9999999"));
    expect(ub.stderr).toMatch(/at line 11 \(fees\.c, line 5\)/);
    expect(explainRun(ub)[0]).toMatchObject({ mistake: "overflow", line: 11 });
  });

  it("explains marks that do not fit and the limit of Step through", async () => {
    expect(explainRun(await run(FEES.replace("// file: main.c", "// file: fees.c")))[0].mistake).toBe("file-marks");
    const t = await runner.trace({ language: "c", code: FEES, stdin: "" });
    expect(t.status).toBe("compile_error");
    expect(explainRun({ ...t, stderr: "", signal: null })[0].mistake).toBe("trace-many-files");
  });

  it("ignores AddressSanitizer's echo of a clash", () => {
    const ld = "/usr/bin/ld: /tmp/a.o:/work/b.c:2: multiple definition of `n'; /tmp/c.o:/work/a.c:1: first defined here\n/usr/bin/ld: /tmp/a.o:(.bss+0x0): multiple definition of `__odr_asan.n'; /tmp/c.o:(.bss+0x0): first defined here";
    expect(parseGcc(ld)).toEqual([{ severity: "error", message: "multiple definition of 'n'" }]);
    expect(parseGcc(ld, splitFiles("// file: a.c\nint n;\n// file: b.c\n\nint n;"))).toEqual([{ severity: "error", message: "multiple definition of 'n'", line: 5, file: "b.c" }]);
  });
});

const PASTES: Paste[] = [false, true].flatMap((guard) => [false, true].map((bodyInHeader) => ({ guard, bodyInHeader })));
const inTemp = (fn: (dir: string) => void) => { const dir = mkdtempSync(path.join(tmpdir(), "modules-")); try { fn(dir); } finally { rmSync(dir, { recursive: true, force: true }); } };

describe("the include lab", () => {
  it("gives the verdict that gcc and the linker give", async () => {
    for (const s of PASTES) {
      const r = await run(pasteProgram(s)), v = pasteVerdict(s);
      if (v.kind === "ok") expect(r).toMatchObject({ status: "ok", stdout: "Fee: 40 cents\n", diagnostics: [] });
      else expect(r.diagnostics[0].message).toBe(v.kind === "compile" ? "redefinition of ‘struct fee_rule’" : "multiple definition of 'fee'");
      expect(explainRun(r)[0]?.mistake).toBe({ ok: undefined, compile: "type-twice", link: "defined-twice" }[v.kind]);
    }
  });
  it("pastes like the real preprocessor", () => {
    const squash = (l: string) => l.replace(/\s+/g, " ").replace(/ ?([(){};,*&]) ?/g, "$1").trim();
    for (const s of PASTES) inTemp((dir) => {
      const files = splitFiles(pasteProgram(s))!;
      for (const f of files) writeFileSync(path.join(dir, f.name), f.name === "main.c" ? f.text.replace("#include <stdio.h>", "") : f.text);
      const real = execFileSync("gcc", ["-E", "-P", "main.c"], { cwd: dir, encoding: "utf8" }).split("\n").map(squash).filter(Boolean);
      expect(expand(s).filter((l) => l.from !== "stdio.h").map((l) => squash(l.text))).toEqual(real);
    });
    expect(feesH({ guard: true, bodyInHeader: false })[0]).toBe("#ifndef FEES_H");
  });
});

describe("the linker lab", () => {
  it("matches the real linker for all nine pairs", async () => {
    for (const f of [0, 1, 2] as Kind[]) for (const m of [0, 1, 2] as Kind[]) {
      const r = await run(linkProgram(f, m)), x = link(f, m);
      const where = `${KINDS[f]} / ${KINDS[m]}`;
      if (x.kind === "ok") expect(r.stdout, where).toBe(`main.c sees ${x.main}, fees.c sees ${x.fees}\n`);
      else expect(r.diagnostics.map((d) => d.message), where).toContain(x.kind === "twice" ? "multiple definition of 'count'" : "undefined reference to 'count'");
      if (x.kind === "ok") expect(r.diagnostics, where).toEqual([]);
    }
  });
});

describe("the make lab", () => {
  const C: Record<string, string> = {
    "fees.h": "int fee(int amount);\n", "report.h": "void report(int amount);\n",
    "fees.c": "#include \"fees.h\"\nint fee(int amount) { return amount / 40; }\n",
    "report.c": "#include <stdio.h>\n#include \"report.h\"\nvoid report(int amount) { printf(\"%d\\n\", amount); }\n",
    "main.c": "#include \"fees.h\"\n#include \"report.h\"\nint main(void) { report(fee(2000)); return 0; }\n",
  };
  const wait = () => execFileSync("sleep", ["0.02"]);
  /** Each step changes the files named, or runs make when it is empty. */
  const steps: string[][] = [[], [], ["fees.c"], [], ["fees.h"], [], ["report.h"], [], ["main.c", "report.c"], [], ["fees.h", "report.h"], []];
  for (const forget of [false, true]) it(`runs the same commands as make${forget ? ", also with a forgotten header" : ""}`, () => inTemp((dir) => {
    for (const [n, text] of Object.entries(C)) writeFileSync(path.join(dir, n), text);
    writeFileSync(path.join(dir, "Makefile"), makefile(makeRules(forget)));
    let times: Times = Object.fromEntries(SOURCES.map((f, i) => [f, i + 1]));
    for (const step of steps) {
      wait();
      if (step.length) {
        for (const f of step) { execFileSync("touch", [f], { cwd: dir }); times = { ...times, [f]: Math.max(...Object.values(times)) + 1 }; }
        continue;
      }
      const real = execFileSync("make", ["--no-print-directory"], { cwd: dir, encoding: "utf8" }).trim().split("\n");
      const model = runMake(times, makeRules(forget));
      times = model.times;
      expect(real).toEqual(model.ran.length ? model.ran : ["make: 'atm' is up to date."]);
    }
  }), 30_000);
});
