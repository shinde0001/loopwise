import { describe, expect, it } from "vitest";
import {
  BORROW_CASES, CALL_STEPS, CALLS_RS, callScreen, INDEX_START, indexProgram, indexRs, LOOP_CASES, type MapOp, mapAfter,
  MAP_PORTS, mapProgram, MUT_CASES, OWNER_OUTPUT, OWNER_PROBES, OWNER_RS, OWNER_STEPS,
  SCOPE_NAMES, SCOPE_PLACES, SCOPE_RS, scopeProbe, scopeWhy, TEXT_TOOLS, textProgram,
} from "@/components/lesson/rsowning";
import { runner } from "@/lib/runner";

const run = (code: string, stdin = "") => runner.run({ language: "rust", code, stdin });
const errors = (r: Awaited<ReturnType<typeof run>>) => r.diagnostics.filter((d) => d.severity === "error").map((d) => d.message);

describe("the calls lab", () => {
  it("shows what the real program prints", async () => {
    const r = await run(CALLS_RS);
    expect(r.stdout).toBe(callScreen(CALL_STEPS.length - 1) + "\n");
  }, 60_000);
});

describe("the scope lab", () => {
  it("knows exactly which names the compiler accepts", async () => {
    for (const at of SCOPE_PLACES) for (const n of SCOPE_NAMES) {
      const r = await run(scopeProbe(at, n));
      const ok = scopeWhy(at, n).known;
      expect([at, n, r.status]).toEqual([at, n, ok ? "ok" : "compile_error"]);
      if (!ok) expect(errors(r)[0]).toContain(`cannot find value \`${n}\``);
    }
  }, 300_000);
  it("starts from a program that runs", async () => {
    expect((await run(SCOPE_RS)).status).toBe("ok");
  }, 60_000);
});

describe("the owner lab", () => {
  it("shows what the real program prints", async () => {
    const r = await run(OWNER_RS);
    expect(r.stdout).toBe(OWNER_OUTPUT);
    expect(r.diagnostics).toEqual([]);
    expect(OWNER_STEPS.filter((s) => s.out).map((s) => s.out + "\n").join("")).toBe(OWNER_OUTPUT);
  }, 60_000);
  it("says the truth about moved and copied names", async () => {
    for (const p of OWNER_PROBES) {
      const l = OWNER_RS.split("\n");
      l.splice(p.after, 0, `    println!("{}", ${p.name});`);
      const r = await run(l.join("\n"));
      expect([p.name, r.status]).toEqual([p.name, p.ok ? "ok" : "compile_error"]);
      if (!p.ok) expect(errors(r)[0]).toContain(`moved value: \`${p.name}\``);
    }
  }, 120_000);
});

describe("the borrow labs", () => {
  for (const [name, cases] of [["borrowing", BORROW_CASES], ["mutable borrowing", MUT_CASES], ["loops", LOOP_CASES]] as const) {
    it(`${name}: every case behaves as the lab says`, async () => {
      for (const c of cases) {
        const r = await run(c.code);
        if (c.says) { expect([c.id, r.status]).toEqual([c.id, "compile_error"]); expect(errors(r)[0]).toContain(c.says); }
        else { expect([c.id, r.status, r.stdout]).toEqual([c.id, "ok", c.shows]); expect([c.id, r.diagnostics]).toEqual([c.id, []]); }
      }
    }, 200_000);
  }
});

describe("the index lab", () => {
  it("gives the value or the real panic message", async () => {
    for (const list of [[...INDEX_START], [...INDEX_START, 300, 120, 680]]) for (const i of [0, 2, 3, 5]) {
      const r = await run(indexProgram(list, i));
      const want = indexRs(list, i);
      if (want.panic) { expect(r.status).toBe("runtime_error"); expect(r.stderr).toContain(want.panic); }
      else expect(r.stdout).toBe(`${want.value}\n`);
    }
  }, 200_000);
});

describe("the text lab", () => {
  it("shows what the real program prints for every tool", async () => {
    for (const t of TEXT_TOOLS) expect([t.id, (await run(textProgram(t.expr))).stdout]).toEqual([t.id, t.shows + "\n"]);
  }, 200_000);
});

describe("the map lab", () => {
  it("shows the same sorted table as the real program", async () => {
    const [r, a, o] = MAP_PORTS;
    const days: MapOp[][] = [
      [{ kind: "sell", port: r }, { kind: "sell", port: a }, { kind: "sell", port: r }],
      [{ kind: "sell", port: o }, { kind: "remove", port: o }, { kind: "remove", port: a }, { kind: "sell", port: o }, { kind: "set", port: "Ash Bay", n: 10 }, { kind: "sell", port: "Ash Bay" }],
    ];
    for (const ops of days) {
      const out = await run(mapProgram(ops));
      expect(out.diagnostics).toEqual([]);
      expect(out.stdout).toBe(mapAfter(ops).map(([k, v]) => `${k}: ${v}\n`).join(""));
    }
  }, 120_000);
});
