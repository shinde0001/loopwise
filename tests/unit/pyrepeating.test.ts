import { describe, expect, it } from "vitest";
import { CASES, checkCells, dayCode, INNER, patternCode, patternText, rangeValues, runDay, runWhile, SHEETS_PY, SIGNS, SPOTS, STEPS_PY, TYPED, withProbe, type PatternSet, type Spot } from "@/components/lesson/pyrepeating";
import { runner } from "@/lib/runner";

const python = (code: string, stdin = "") => runner.run({ language: "python", stdin, code });

it("the while loop of the lab behaves like Python, in every setting", async () => {
  // Python plays every setting and stops after 50 rounds, like the lab.
  for (const sign of SIGNS) for (const step of STEPS_PY) {
    const real = await python(`for start in range(10):
    for limit in range(10):
        n = start
        rounds = 0
        while n ${sign} limit and rounds < 50:
            print(n, end=",")
            n = n ${step}
            rounds += 1
        print("never" if n ${sign} limit else n)`);
    const mine = Array.from({ length: 100 }, (_, i) => {
      const r = runWhile({ start: Math.floor(i / 10), sign, limit: i % 10, step });
      return `${r.printed.map((x) => x + ",").join("")}${r.after ?? "never"}\n`;
    });
    expect(real.stdout).toBe(mine.join(""));
  }
}, 30_000);

it("range gives the same numbers as Python", async () => {
  const real = await python("for step in (1, 2, 3, -1, -2):\n    for start in range(-2, 13):\n        for stop in range(-2, 13):\n            print(*range(start, stop, step))");
  const mine: string[] = [];
  for (const step of [1, 2, 3, -1, -2]) for (let a = -2; a < 13; a++) for (let b = -2; b < 13; b++) mine.push(rangeValues(a, b, step).join(" "));
  expect(real.stdout.replace(/\n$/, "").split("\n")).toEqual(mine);
});

it("the day at the desk ends like the real program", async () => {
  for (const zero of ["break", "continue"] as const) for (const end of ["break", "continue"] as const) for (const first of [true, false]) {
    const s = { zero, end, first }, mine = runDay(s), real = await python(dayCode(s), TYPED.join("\n") + "\n");
    if (mine.over) expect(real.stdout).toBe(`${mine.count} ${mine.total}\n`);
    else expect(real.stderr).toContain("EOFError");
  }
  expect(runDay({ zero: "continue", end: "break", first: false })).toEqual({ did: ["added", "skipped", "added", "left"], count: 2, total: 60, over: true });
}, 60_000);

it("the patterns are what Python prints", async () => {
  const all: PatternSet[] = [1, 3, 5].flatMap((rows) => INNER.flatMap((inner) => (["inner", "outer", "after"] as const).map((place) => ({ rows, inner, place }))));
  const real = await python(all.map((s) => patternCode(s) + "\nprint('|')").join("\n"));
  expect(real.stdout).toBe(all.map((s) => patternText(s).text + "|\n").join(""));
});

describe("tracing", () => {
  it("the tables hold what the programs really do", async () => {
    for (const s of SHEETS_PY) {
      const real = await python(`${s.code}\n    print(${s.cols.join(", ")})`);
      expect(real.stdout).toBe(s.rows.map((r) => r.join(" ") + "\n").join(""));
    }
    const full = [...SHEETS_PY[0].rows, ["", ""], ["", ""]];
    expect(checkCells(full, SHEETS_PY[0].rows).flat().every(Boolean)).toBe(true);
    expect(checkCells([...SHEETS_PY[0].rows, ["5", "28"]], SHEETS_PY[0].rows)[3]).toEqual([false, false]);
  });
  it("every probe prints what the lab shows", async () => {
    for (const c of CASES) {
      expect((await python(c.lines.join("\n"))).stdout).toBe(c.does + "\n");
      for (const spot of Object.keys(SPOTS) as Spot[]) {
        const real = await python(withProbe(c, spot).lines.join("\n"));
        if (c.out[spot].includes("Error")) expect(real.stderr).toContain(c.out[spot]);
        else expect(real.stdout).toBe((c.out[spot] ? c.out[spot] + "\n" : "") + c.does + "\n");
      }
    }
  }, 90_000);
});
