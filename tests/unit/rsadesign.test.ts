import { describe, expect, it } from "vitest";
import {
  builderProgram, builderResult, CASES, errorProgram, errorResult, MUTANTS, stateProgram, stateRun, testOutput, testProgram,
  type CapacityCall, type Ev, type Style, type Text,
} from "@/components/lesson/rsadesign";
import { runner } from "@/lib/runner";

const run = (code: string, stdin = "") => runner.run({ language: "rust", code, stdin });
const errors = (r: Awaited<ReturnType<typeof run>>) => r.diagnostics.filter((d) => d.severity === "error").map((d) => d.message);

describe("the state lab", () => {
  it("prints what the real machine prints, for several event lists", async () => {
    const lists: Ev[][] = [
      [],
      ["depart", "board", "depart", "board", "arrive"],
      ["arrive", "board", "board", "depart", "depart", "arrive", "board", "depart"],
    ];
    for (const events of lists) {
      const r = await run(stateProgram(events));
      expect(r.status).toBe("ok");
      expect(r.stdout).toBe(stateRun(events).out);
    }
  }, 300_000);
});

describe("the builder lab", () => {
  it("says what build says for every set of calls", async () => {
    for (const name of [false, true]) for (const home of [false, true]) for (const capacity of ["none", "80", "900", "0"] as CapacityCall[]) {
      const s = { name, home, capacity };
      const r = await run(builderProgram(s));
      expect([s, r.status]).toEqual([s, "ok"]);
      expect([s, r.stdout]).toEqual([s, builderResult(s)]);
    }
  }, 300_000);
});

describe("the error lab", () => {
  it("matches the compiler and the output for every style and text", async () => {
    for (const style of ["none", "from", "map", "box"] as Style[]) for (const text of ["120", "x", "900"] as Text[]) {
      const r = await run(errorProgram(style, text));
      const want = errorResult(style, text);
      if (want.ok) { expect([style, text, r.status]).toEqual([style, text, "ok"]); expect(r.stdout).toBe(want.out); }
      else { expect(r.status).toBe("compile_error"); expect(errors(r)[0]).toContain(want.error); }
    }
  }, 300_000);
});

describe("the test lab", () => {
  it("fails the tests that the lab says fail, for every wrong version", async () => {
    const all = CASES.map(() => true);
    const few = CASES.map((_, i) => i < 3);
    const mid = CASES.map((_, i) => i !== 5 && i !== 6);
    for (const m of MUTANTS) for (const on of [all, few, mid]) {
      const r = await run(testProgram(m.id, on));
      expect([m.id, r.status]).toEqual([m.id, "ok"]);
      expect([m.id, r.stdout]).toEqual([m.id, testOutput(m.id, on).out]);
    }
  }, 300_000);
  it("catches every wrong version with the full list, and misses one with a short list", () => {
    const all = CASES.map(() => true);
    for (const m of MUTANTS.filter((x) => x.id !== "right")) expect(testOutput(m.id, all).failed).toBeGreaterThan(0);
    expect(testOutput("right", all).failed).toBe(0);
    expect(testOutput("edge", CASES.map((_, i) => i < 3)).failed).toBe(0);
  });
});
