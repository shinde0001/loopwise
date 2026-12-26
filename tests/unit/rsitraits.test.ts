import { describe, expect, it } from "vitest";
import {
  boardOutput, boardProgram, boundProgram, boundResult, groupProgram, groupRun, implProgram, implResult, type Kind,
  monoOutput, monoProgram, orderOutput, orderProgram, queueProgram, queueRun, type QueueOp, setOutput, setProgram,
  SET_PORTS, sliceProgram, sliceResult, sortOutput, sortProgram, type SortKey, type TripField,
} from "@/components/lesson/rsitraits";
import { runner } from "@/lib/runner";

const run = (code: string, stdin = "") => runner.run({ language: "rust", code, stdin });
const errors = (r: Awaited<ReturnType<typeof run>>) => r.diagnostics.filter((d) => d.severity === "error").map((d) => d.message);
const bools = [false, true];

describe("the impl lab", () => {
  it("says what Rust says for every set of impls", async () => {
    for (const delay of bools) for (const weather of bools) for (const own of bools) {
      const s = { delay, weather, own };
      const r = await run(implProgram(s));
      const want = implResult(s);
      if (want.ok) { expect(r.status).toBe("ok"); expect(r.stdout).toBe(want.out); }
      else { expect(r.status).toBe("compile_error"); expect(errors(r)[0]).toContain(want.error); }
    }
  }, 300_000);
});

describe("the order lab", () => {
  it("sorts like derive(Ord) for every field order", async () => {
    const f: TripField[] = ["port", "hour", "ferry"];
    const perms = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]].map((p) => p.map((i) => f[i]));
    for (const p of perms) {
      const r = await run(orderProgram(p));
      expect([p, r.stdout]).toEqual([p, orderOutput(p)]);
    }
  }, 300_000);
});

describe("the monomorphization lab", () => {
  it("prints what the calls print, with no errors", async () => {
    for (const calls of [["fares"], ["ports", "delays"], ["delays", "fares", "ports", "fares"]] as const) {
      const r = await run(monoProgram([...calls]));
      expect(r.status).toBe("ok");
      expect(r.stdout).toBe(monoOutput([...calls]));
      expect(errors(r)).toEqual([]);
    }
  }, 300_000);
});

describe("the bound lab", () => {
  it("names the first error for every set of bounds", async () => {
    for (const ord of bools) for (const display of bools) for (const debug of bools) for (const weather of bools) {
      const s = { ord, display, debug, weather };
      const r = await run(boundProgram(s));
      const want = boundResult(s);
      if (want.ok) { expect([s, r.status, r.stdout]).toEqual([s, "ok", want.out]); }
      else { expect([s, r.status]).toEqual([s, "compile_error"]); expect(errors(r)[0]).toContain(want.error); }
    }
  }, 600_000);
});

describe("the dispatch lab", () => {
  it("prints the board the real program prints", async () => {
    const cases: Kind[][] = [[], ["Delay"], ["Weather", "Closed", "Delay", "Delay", "Weather"]];
    for (const c of cases) {
      const r = await run(boardProgram(c));
      expect([c, r.status, r.stdout]).toEqual([c, "ok", boardOutput(c)]);
    }
  }, 300_000);
});

describe("the group lab", () => {
  it("logs Occupied and Vacant like the real entry", async () => {
    for (const c of [[], [0], [0, 1, 2, 3, 4], [2, 2, 4]]) {
      const r = await run(groupProgram(c));
      expect([c, r.status, r.stdout]).toEqual([c, "ok", groupRun(c).out]);
    }
  }, 300_000);
});

describe("the set lab", () => {
  it("shows the real set operations", async () => {
    const p = [...SET_PORTS];
    const cases: [string[], string[]][] = [[[], []], [p, p], [[p[0], p[2]], [p[1], p[3]]], [[p[4], p[0], p[2]], [p[2], p[4]]], [[], [p[1]]]];
    for (const [h, s] of cases) {
      const r = await run(setProgram(h, s));
      expect([h, s, r.status, r.stdout]).toEqual([h, s, "ok", setOutput(h, s)]);
    }
  }, 300_000);
});

describe("the queue lab", () => {
  it("serves the queue like VecDeque", async () => {
    const cases: QueueOp[][] = [
      [],
      [{ kind: "pop" }],
      [{ kind: "back", name: "Lena" }, { kind: "front", name: "Omar" }, { kind: "back", name: "Yuki" }, { kind: "pop" }],
      [{ kind: "front", name: "Ade" }, { kind: "pop" }, { kind: "pop" }, { kind: "back", name: "Sven" }],
    ];
    for (const c of cases) {
      const r = await run(queueProgram(c));
      expect([c, r.status, r.stdout]).toEqual([c, "ok", queueRun(c).out]);
    }
  }, 300_000);
});

describe("the sort lab", () => {
  it("sorts like sort_by_key for every key", async () => {
    for (const key of ["minutes", "ferry", "port"] as SortKey[]) for (const rev of bools) {
      const r = await run(sortProgram(key, rev));
      expect([key, rev, r.status, r.stdout]).toEqual([key, rev, "ok", sortOutput(key, rev)]);
    }
  }, 300_000);
});

describe("the slice lab", () => {
  it("knows when a slice of the Vec panics, and why", async () => {
    for (const [a, b] of [[0, 2], [1, 4], [3, 3], [0, 5], [4, 2], [2, 7]]) {
      const r = await run(sliceProgram(false, a, b));
      const want = sliceResult(false, a, b);
      if (want.ok) expect([a, b, r.status, r.stdout]).toEqual([a, b, "ok", want.out]);
      else { expect([a, b, r.status]).toEqual([a, b, "runtime_error"]); expect(r.stderr).toContain(want.panic); }
    }
  }, 300_000);
  it("knows when a slice of the text panics", async () => {
    for (const [a, b] of [[0, 2], [0, 1], [2, 7], [1, 3], [3, 1], [0, 9], [7, 7]]) {
      const r = await run(sliceProgram(true, a, b));
      const want = sliceResult(true, a, b);
      if (want.ok) expect([a, b, r.status, r.stdout]).toEqual([a, b, "ok", want.out]);
      else expect([a, b, r.status]).toEqual([a, b, "runtime_error"]);
    }
  }, 300_000);
});
