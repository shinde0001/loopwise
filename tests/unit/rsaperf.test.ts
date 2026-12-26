import { describe, expect, it } from "vitest";
import { runner } from "@/lib/runner";
import {
  BOOKINGS,
  countProgram,
  countSteps,
  growOutput,
  growProgram,
  KINDS,
  type LayoutField,
  layoutOutput,
  layoutProgram,
  lookOutput,
  lookProgram,
  METHODS,
  OFFSETS,
  pipeOutput,
  pipeProgram,
  PLANS,
  pointerProgram,
  pointerResult,
  PTR_OPS,
  PUSHES,
  SIZES,
  TAKES,
  TARGETS,
  UNSAFE_OPS,
  unsafeProgram,
  unsafeResult,
} from "@/components/lesson/rsaperf";

const bools = [false, true];
const run = (code: string, stdin = "") => runner.run({ language: "rust", code, stdin });

describe("the count lab", () => {
  it("counts the same looks as the real program", async () => {
    for (const n of SIZES) for (const m of METHODS) for (const t of TARGETS) {
      const r = await run(countProgram(n, m, t));
      expect(r.status).toBe("ok");
      expect(r.diagnostics).toEqual([]);
      expect([n, m, t, r.stdout]).toEqual([n, m, t, `${countSteps(n, m, t)} steps\n`]);
    }
  }, 300_000);
});


describe("the grow lab", () => {
  it("prints what the real Vec does", async () => {
    for (const n of PUSHES) for (const plan of PLANS) {
      const r = await run(growProgram(n, plan));
      expect(r.status).toBe("ok");
      expect(r.diagnostics).toEqual([]);
      expect([n, plan, r.stdout]).toEqual([n, plan, growOutput(n, plan)]);
    }
  }, 300_000);
});


describe("the pipe lab", () => {
  it("counts the runs of each stage like the real program", async () => {
    for (const filter of bools) for (const map of bools) for (const take of TAKES) {
      const p = { filter, map, take };
      const r = await run(pipeProgram(p));
      expect(r.status).toBe("ok");
      expect(r.diagnostics).toEqual([]);
      expect(r.diagnostics.filter((d) => d.severity === "error")).toEqual([]);
      expect([p, r.stdout]).toEqual([p, pipeOutput(p)]);
    }
  }, 300_000);
});


describe("the pick lab", () => {
  it("counts the comparisons that the real collections make", async () => {
    for (const n of BOOKINGS) for (const k of KINDS) {
      const r = await run(lookProgram(n, k));
      expect(r.status).toBe("ok");
      expect(r.diagnostics).toEqual([]);
      expect([n, k, r.stdout]).toEqual([n, k, lookOutput(n, k)]);
    }
  }, 300_000);
});


describe("the unsafe lab", () => {
  it("says what the real compiler says", async () => {
    for (const op of UNSAFE_OPS) for (const wrapped of bools) {
      const r = await run(unsafeProgram(op, wrapped));
      const want = unsafeResult(op, wrapped);
      const errs = r.diagnostics.filter((d) => d.severity === "error").map((d) => d.message);
      const warns = r.diagnostics.filter((d) => d.severity === "warning").map((d) => d.message);
      if (want.ok) {
        expect([op, wrapped, r.status, errs]).toEqual([op, wrapped, "ok", []]);
        expect([op, wrapped, r.stdout]).toEqual([op, wrapped, want.out]);
        if (want.warning) expect(warns.some((w) => w.includes(want.warning!))).toBe(true);
        else expect([op, wrapped, warns.filter((w) => !w.includes("static_mut"))]).toEqual([op, wrapped, []]);
      } else {
        expect([op, wrapped, r.status]).toEqual([op, wrapped, "compile_error"]);
        expect(errs[0]).toContain(want.error);
      }
    }
  }, 300_000);
});


describe("the pointer lab", () => {
  it("prints what the real pointer does, for every place inside the array", async () => {
    for (const k of OFFSETS) for (const op of PTR_OPS) {
      const want = pointerResult(k, op);
      if (!want.run) continue; // places outside the array are never run
      const r = await run(pointerProgram(k, op));
      expect(r.status).toBe("ok");
      expect(r.diagnostics).toEqual([]);
      expect([k, op, r.stdout]).toEqual([k, op, want.out]);
    }
  }, 300_000);
  it("never runs a place outside the array", () => {
    expect(OFFSETS.filter((k) => !pointerResult(k, "read").run)).toEqual([5, 7]);
  });
});


const permutations = <T,>(xs: T[]): T[][] => (xs.length <= 1 ? [xs] : xs.flatMap((x, i) => permutations([...xs.slice(0, i), ...xs.slice(i + 1)]).map((p) => [x, ...p])));

describe("the layout lab", () => {
  it("gives the size, the alignment and the offsets of the real compiler, for every order", async () => {
    const fields: LayoutField[] = ["class", "seat", "deck", "open"];
    for (const order of permutations(fields)) for (const c of bools) {
      const r = await run(layoutProgram(order, c));
      expect(r.status).toBe("ok");
      expect(r.diagnostics).toEqual([]);
      expect([order, c, r.stdout]).toEqual([order, c, layoutOutput(order, c)]);
    }
  }, 600_000);
});
