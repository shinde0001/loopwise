import { execFileSync } from "node:child_process";
import { mkdtempSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { BENCH, benchResult, benchSays, benchSource, HOT_PROFILES, hotRun, OPT_FUNCTIONS, type Level } from "@/components/lesson/speeding";
import { runner } from "@/lib/runner";

/** The machine instructions of one function, as in the lessons: no directives, no labels. */
function machineCode(source: string, level: Level) {
  const dir = mkdtempSync(path.join(tmpdir(), "speeding-"));
  try {
    writeFileSync(path.join(dir, "f.c"), source);
    const asm = execFileSync("gcc", ["-std=c17", `-${level}`, "-fcf-protection=none", "-fno-asynchronous-unwind-tables", "-fno-ident", "-S", "-o", "-", path.join(dir, "f.c")], { encoding: "utf8" });
    return asm.split("\n").filter((l) => l.startsWith("\t") && !l.startsWith("\t.")).map((l) => l.trim());
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}
const hasLoop = (code: string[]) => code.some((i) => /^j[a-z]+\s+\.L/.test(i));

describe("timing: does the loop of a benchmark survive", () => {
  it("every case of the table equals what gcc really makes", () => {
    for (const level of ["O0", "O2"] as const) for (const used of [false, true]) for (const keep of [false, true]) {
      const code = machineCode(benchSource(used, keep), level);
      const r = benchResult({ level, used, keep });
      expect({ level, used, keep, instructions: code.length, loop: hasLoop(code) }).toEqual({ level, used, keep, ...r });
    }
    expect(Object.keys(BENCH)).toHaveLength(8);
  });
  it("only the optimized build with an unused plain sum loses its loop, and the text says so", () => {
    const gone = Object.entries(BENCH).filter(([, v]) => !v.loop).map(([k]) => k);
    expect(gone).toEqual(["O2-false-false"]);
    expect(benchSays({ level: "O2", used: false, keep: false })).toContain("removed the whole loop");
    expect(benchSays({ level: "O2", used: false, keep: true })).toContain("volatile");
  });
});

describe("profiling: a faster part", () => {
  it("the shares are whole percents of the total", () => {
    for (const p of Object.values(HOT_PROFILES)) expect(p.reduce((a, b) => a + b, 0)).toBe(100);
  });
  it("the numbers of the lesson", () => {
    expect(hotRun("linear", [10, 1, 1, 1]).speedup).toBeCloseTo(3.356, 3);
    expect(hotRun("linear", [1000, 1, 1, 1]).speedup).toBeCloseTo(4.53, 2);
    expect(hotRun("linear", [1, 1, 100, 1]).speedup).toBeLessThan(1.02);
    expect(hotRun("linear", [1, 1, 1, 1]).hottest).toBe(0);
    expect(hotRun("linear", [100, 1, 1, 1]).hottest).toBe(1);
    expect(hotRun("binary", [1, 1, 1, 1]).hottest).toBe(1);
  });
  it("equals a C program that does the same sum", async () => {
    const cases: [number, number[]][] = [[0, [10, 1, 100, 2]], [1, [100, 10, 1, 1]], [0, [1, 2, 100, 10]]];
    const names = ["linear", "binary"] as const;
    const code = `#include <stdio.h>
int main(void) {
    double shares[2][4] = {{78, 20, 1, 1}, {26, 72, 2, 0}};
    double f[3][4] = {{10, 1, 100, 2}, {100, 10, 1, 1}, {1, 2, 100, 10}};
    int p[3] = {0, 1, 0};
    for (int c = 0; c < 3; c++) {
        double total = 0;
        for (int i = 0; i < 4; i++) { total += shares[p[c]][i] / f[c][i]; }
        printf("%.4f\\n", 100 / total);
    }
    return 0;
}`;
    const r = await runner.run({ language: "c", code, stdin: "" });
    const got = r.stdout.trim().split("\n").map(Number);
    cases.forEach(([p, f], i) => expect(hotRun(names[p], f).speedup).toBeCloseTo(got[i], 3));
  });
});

describe("optimizing: the machine code of -O0 and -O2", () => {
  it("every listing equals what gcc really makes", () => {
    for (const f of OPT_FUNCTIONS) {
      expect(machineCode(f.source, "O0"), `${f.name} O0`).toEqual([...f.O0]);
      expect(machineCode(f.source, "O2"), `${f.name} O2`).toEqual([...f.O2]);
    }
  });
  it("shows what the lesson says about each function", () => {
    const by = Object.fromEntries(OPT_FUNCTIONS.map((f) => [f.name, f]));
    expect(by.fee_for.O2.some((x) => x.startsWith("imul"))).toBe(true);
    expect(by.fee_for.O0.some((x) => x.startsWith("imul"))).toBe(true);
    expect(by.eighth.O0.some((x) => x.startsWith("shr"))).toBe(true);
    expect(hasLoop([...by.find.O2]) && hasLoop([...by.sum_to.O2])).toBe(true);
    expect(by.eighth.O2.length * 2).toBeLessThan(by.eighth.O0.length);
  });
});
