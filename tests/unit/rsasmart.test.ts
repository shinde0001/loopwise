import { describe, expect, it } from "vitest";
import {
  borrowProgram, borrowResult, chainOutput, chainProgram, convOutput, convProgram, CONV_VALUES, countOutput, countProgram,
  type CountOp, dropOutput, dropProgram, type Hold, opProgram, opResult, OP_EXPRS, type OpSet, weakOutput, weakProgram,
} from "@/components/lesson/rsasmart";
import { runner } from "@/lib/runner";

const run = (code: string, stdin = "") => runner.run({ language: "rust", code, stdin });
const errors = (r: Awaited<ReturnType<typeof run>>) => r.diagnostics.filter((d) => d.severity === "error").map((d) => d.message);
const warnings = (r: Awaited<ReturnType<typeof run>>) => r.diagnostics.filter((d) => d.severity === "warning").map((d) => d.message);

describe("the chain lab", () => {
  it("prints the stops, newest first", async () => {
    for (const names of [[], ["Ash Bay"], ["North Pier", "Ash Bay", "Old Mill"], ["Reed Point", "Reed Point", "Stonehaven"]]) {
      const r = await run(chainProgram(names));
      expect(r.status).toBe("ok");
      expect(warnings(r)).toEqual([]);
      expect(r.stdout).toBe(chainOutput(names));
    }
  }, 300_000);
});

describe("the owners lab", () => {
  it("counts the owners like Rc does", async () => {
    const lists: CountOp[][] = [[], ["give"], ["give", "give", "give"], ["give", "give", "close", "close"], ["give", "close", "give", "give", "close"]];
    for (const ops of lists) {
      const r = await run(countProgram(ops));
      expect(r.status).toBe("ok");
      expect(warnings(r)).toEqual([]);
      expect(r.stdout).toBe(countOutput(ops));
    }
  }, 300_000);
});

describe("the RefCell lab", () => {
  it("panics, or not, as the lab says", async () => {
    const kinds: Hold[] = ["read", "write"];
    for (const first of kinds) for (const second of kinds) for (const tryIt of [false, true]) {
      const r = await run(borrowProgram(first, second, tryIt));
      const want = borrowResult(first, second, tryIt);
      expect(warnings(r)).toEqual([]);
      if (want.ok && want.fails) {
        expect(r.status).toBe("runtime_error");
        expect(r.stderr).toContain("already");
      } else {
        expect(r.status).toBe("ok");
      }
      if (want.ok) expect(r.stdout).toBe(want.out);
    }
  }, 300_000);
});

describe("the Weak lab", () => {
  it("frees both values with a weak link, and neither with a strong one", async () => {
    for (const weak of [false, true]) {
      const r = await run(weakProgram(weak));
      expect(r.status).toBe("ok");
      expect(warnings(r)).toEqual([]);
      expect(r.stdout).toBe(weakOutput(weak));
    }
  }, 300_000);
});

describe("the Drop lab", () => {
  it("drops in the order the lab says", async () => {
    for (const early of [[], [0], [2, 0], [1, 2, 0], [1]]) {
      const r = await run(dropProgram(early));
      expect(r.status).toBe("ok");
      expect(warnings(r)).toEqual([]);
      expect(r.stdout).toBe(dropOutput(early));
    }
  }, 300_000);
});

describe("the operator lab", () => {
  it("accepts and refuses like the compiler", async () => {
    const sets: OpSet[] = [
      { add: false, sub: false, mul: false, eq: false, ord: false },
      { add: true, sub: true, mul: true, eq: false, ord: false },
      { add: false, sub: false, mul: false, eq: true, ord: false },
      { add: false, sub: false, mul: false, eq: false, ord: true },
      { add: false, sub: false, mul: false, eq: true, ord: true },
      { add: true, sub: true, mul: true, eq: true, ord: true },
    ];
    for (const s of sets) for (const e of OP_EXPRS) {
      const r = await run(opProgram(s, e));
      const want = opResult(s, e);
      if (want.ok) {
        expect([s, e, r.status]).toEqual([s, e, "ok"]);
        expect([s, e, r.stdout]).toEqual([s, e, want.out]);
      } else {
        expect([s, e, r.status]).toEqual([s, e, "compile_error"]);
        expect(errors(r).join("\n")).toContain(want.error);
      }
    }
  }, 600_000);
});

describe("the conversion lab", () => {
  it("prints what as and try_from give", async () => {
    for (const v of CONV_VALUES) {
      const r = await run(convProgram(v));
      expect(r.status).toBe("ok");
      expect(r.stdout).toBe(convOutput(v));
    }
  }, 300_000);
});
