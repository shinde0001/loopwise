import { describe, expect, it } from "vitest";
import {
  ARMS_RS, BUGS_RS, OPS_RS, VALUE_CHANGES_RS, breakProgram, breakRs, carryProgram, carrySteps, chainProgram, chainRun, compareProgram, compareRs,
  countProgram, countSteps, gridProgram, gridRs, logicProgram, logicRs, matchProgram, matchRs, rangeProgram, rangeRs, valueProgram,
  type CarryRs, type GridRs, type RangeRs,
} from "@/components/lesson/rsdeciding";
import { runner } from "@/lib/runner";

const run = (code: string) => runner.run({ language: "rust", code, stdin: "" });
const lines = (s: string) => s.replace(/\n$/, "").split("\n");
const T = 120_000;

describe("comparisons", () => {
  it("gives the answers of the real compiler", async () => {
    for (const wind of [49, 50, 51]) for (const op of OPS_RS) {
      const r = await run(compareProgram(wind, op, "50"));
      expect(r.stdout, `${wind} ${op}`).toBe(`${compareRs(wind, op, "50")}\n`);
    }
  }, T);
  it("refuses a decimal number and a text", async () => {
    for (const side of ["50.0", '"50"'] as const) {
      expect(compareRs(50, "==", side)).toBeNull();
      const r = await run(compareProgram(50, "==", side));
      expect(r.status).toBe("compile_error");
      expect(r.diagnostics[0].message).toMatch(/^mismatched types/);
    }
  }, T);
});

describe("if, else if, else", () => {
  it("shows what the real program shows", async () => {
    for (const weakFirst of [false, true]) for (const separate of [false, true]) for (const wind of [12, 30, 50]) {
      const c = { wind, weakFirst, separate };
      const r = await run(chainProgram(c));
      expect(r.diagnostics).toEqual([]);
      expect(lines(r.stdout), JSON.stringify(c)).toEqual(chainRun(c));
    }
  }, T);
});

describe("and, or", () => {
  it("looks at the right side exactly when the lab says so", async () => {
    for (const op of ["&&", "||"] as const) for (const wind of [20, 60]) for (const fog of [true, false]) {
      const l = logicRs(wind, fog, op);
      expect((await run(logicProgram(wind, fog, op))).stdout).toBe(`Stay in port: ${l.value}\n`);
      const probe = logicProgram(wind, fog, op).replace(`${op} fog;`, `${op} { println!("looked"); fog };`);
      const r = await run(probe);
      expect(r.stdout.includes("looked"), `${wind} ${op} ${fog}`).toBe(l.right);
    }
  }, T);
});

describe("an if that gives a value", () => {
  it("refuses with the messages of the lab", async () => {
    for (const c of VALUE_CHANGES_RS) {
      const r = await run(valueProgram(c.id));
      if (c.says) {
        expect(r.status, c.id).toBe("compile_error");
        expect(r.diagnostics[0].message.startsWith(c.says), `${c.id}: ${r.diagnostics[0].message}`).toBe(true);
      } else expect(r.stdout).toBe(`${c.shows}\n`);
    }
  }, T);
});

describe("match", () => {
  const [calm, care, stay, rest] = ARMS_RS;
  const cases = [[calm, care, stay, rest], [calm, care, stay], [rest, calm, care, stay], [calm, stay, care, rest], [calm, care, rest], [care, calm, stay, rest]];
  it("finds gaps and unreachable arms like the compiler", async () => {
    for (const arms of cases) for (const wind of [30, 250]) {
      const m = matchRs(arms, wind);
      const r = await run(matchProgram(arms, wind));
      const what = arms.map((a) => a.id).join(" ");
      if (m.out === null) {
        expect(r.status, what).toBe("compile_error");
        expect(r.diagnostics[0].message).toMatch(/^non-exhaustive patterns/);
        continue;
      }
      expect(r.stdout, what).toBe(`${m.out}\n`);
      expect(r.diagnostics.some((d) => /unreachable pattern/.test(d.message)), what).toBe(m.unreachable.length > 0);
    }
  }, T);
});

describe("stepping through a loop", () => {
  it("ends with the screen of the real program", async () => {
    for (const c of [{ waiting: 360, cond: "<" }, { waiting: 360, cond: "<=" }, { waiting: 300, cond: "<" }, { waiting: 360, cond: "!=" }] as CarryRs[]) {
      const p = carrySteps({ ...c, forget: false });
      expect(p.endless).toBe(false);
      expect((await run(carryProgram({ ...c, forget: false }))).stdout).toBe(`${p.steps.at(-1)!.out.join("\n")}\n`);
    }
    for (const b of BUGS_RS.map(([x]) => x).filter((x) => x !== "no-step")) {
      const p = countSteps(b);
      const r = await run(countProgram(b));
      expect(r.stdout, b).toBe(`${p.steps.at(-1)!.out.join("\n")}\n`);
      expect(r.diagnostics.map((d) => `warning: ${d.message}`)[0], b).toBe(p.warn);
    }
  }, T);
  it("tells the truth about the loops that do not end", async () => {
    const never = await run(carryProgram({ waiting: 360, cond: "<", forget: true }));
    expect(never.status).toBe("timeout");
    expect(never.diagnostics[0].message).toBe("variable does not need to be mutable");
    expect(carrySteps({ waiting: 360, cond: "<", forget: true }).endless).toBe(true);
    const jump = await run(carryProgram({ waiting: 300, cond: "!=", forget: false }));
    expect(jump.status).toBe("runtime_error");
    expect(jump.stderr).toContain("attempt to add with overflow");
    expect(carrySteps({ waiting: 300, cond: "!=", forget: false }).end).toContain("17895697");
    expect(Math.floor(2147483647 / 120)).toBe(17895697);
    expect(Math.floor(2147483647 / 30)).toBe(71582788);
    const stuck = await run(countProgram("no-step"));
    expect(stuck.diagnostics[0].message).toBe("variable does not need to be mutable");
    expect(stuck.status).toBe(countSteps("no-step").end.includes("panics") ? "runtime_error" : "timeout");
  }, T);
});

describe("ranges", () => {
  it("gives the numbers of the real loop", async () => {
    const all: RangeRs[] = [
      { from: 0, to: 5, inclusive: false, rev: false, step: 1 }, { from: 1, to: 5, inclusive: true, rev: false, step: 1 },
      { from: 1, to: 6, inclusive: false, rev: false, step: 1 }, { from: 5, to: 1, inclusive: true, rev: false, step: 1 },
      { from: 1, to: 5, inclusive: true, rev: true, step: 1 }, { from: 1, to: 10, inclusive: false, rev: false, step: 2 },
      { from: 0, to: 10, inclusive: true, rev: false, step: 3 }, { from: 2, to: 2, inclusive: false, rev: false, step: 1 },
    ];
    for (const r of all) {
      const got = rangeRs(r);
      expect((await run(rangeProgram(r))).stdout, JSON.stringify(r)).toBe(`${got.map((n) => `${n} `).join("")}\n`);
    }
  }, T);
});

describe("break and continue", () => {
  it("lets the same trips sail", async () => {
    for (const b of [{ at: 4, word: "continue" }, { at: 4, word: "break" }, { at: 1, word: "break" }, { at: 6, word: "continue" }] as const) {
      expect(lines((await run(breakProgram(b))).stdout)).toEqual(breakRs(b));
    }
  }, T);
});

describe("loops inside loops", () => {
  it("prints the same grid", async () => {
    for (const shape of ["full", "triangle", "break", "label"] as const) {
      const g: GridRs = { ports: 3, trips: 3, shape };
      const r = await run(gridProgram(g));
      expect(r.diagnostics).toEqual([]);
      expect(r.stdout, shape).toBe(gridRs(g).join("\n") + (shape === "label" ? "" : "\n"));
    }
  }, T);
});
