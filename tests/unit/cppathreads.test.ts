import { expect, it } from "vitest";
import {
  BREAK_CHANGES, breakProgram, breakResult, type BreakChange, chooseTool, deskMove, deskStart, type DeskMove, ERROR_CARDS, ERROR_TOOLS, futMove, futStart,
  gateMain, gatesProgram, gatesStart, gateStep, type GateWho, pickPattern, PATTERN_CARDS, PATTERNS, saleOutcomes, saleProgram, seatOutcomes,
  STRONG_CALLS, strongProgram, strongResult, type StrongKind,
} from "@/components/lesson/cppathreads";
import { runner } from "@/lib/runner";

const run = (code: string) => runner.run({ language: "cpp", stdin: "", code });

it("threads: with print after join, every order of steps prints 6000, and the real program does too", async () => {
  const outs = new Set<string>();
  const walk = (g: ReturnType<typeof gatesStart>, depth: number) => {
    if (g.main >= gateMain(g.when).length || depth > 20) { outs.add(g.out ?? ""); return; }
    for (const w of ["main", "a", "b"] as GateWho[]) { const r = gateStep(g, w); if (!r.blocked) walk(r.gates, depth + 1); }
  };
  walk(gatesStart("after"), 0);
  expect([...outs]).toEqual(["6000"]);
  const early = new Set<string>();
  const walkEarly = (g: ReturnType<typeof gatesStart>) => {
    if (g.out !== null) { early.add(g.out); return; }
    for (const w of ["main", "a", "b"] as GateWho[]) { const r = gateStep(g, w); if (!r.blocked) walkEarly(r.gates); }
  };
  walkEarly(gatesStart("before"));
  expect([...early].sort()).toEqual(["0", "2700", "3300", "6000"]);
  expect(gateStep(gatesStart("after"), "a").blocked).toBe(true);
  const r = await run(gatesProgram("after"));
  expect(r).toMatchObject({ status: "ok", stdout: "6000\n", diagnostics: [] });
}, 60_000);

it("mutexes: without a lock a sale can be lost, with a lock never; the locked program is exact", async () => {
  expect(saleOutcomes(false)).toEqual([1, 2]);
  expect(saleOutcomes(true)).toEqual([2]);
  const r = await run(saleProgram());
  expect(r).toMatchObject({ status: "ok", stdout: "2\n", diagnostics: [] });
}, 60_000);

it("condition variables: with a condition the printer never breaks and prints everything", () => {
  const moves: DeskMove[] = ["push", "notify", "close", "printer", "spurious"];
  let seed = 7;
  const next = () => (seed = (seed * 1103515245 + 12345) % 2147483648);
  for (let round = 0; round < 500; round++) {
    let d = deskStart(true);
    for (let i = 0; i < 30; i++) d = deskMove(d, moves[next() % moves.length]).desk;
    expect(d.printer).not.toBe("broken");
    d = deskMove(deskMove(d, "close").desk, "printer").desk;
    for (let i = 0; i < 40 && d.printer !== "finished"; i++) d = deskMove(d, "printer").desk;
    expect(d.printer).toBe("finished");
    expect(d.printed).toEqual(Array.from({ length: d.next - 1 }, (_, k) => k + 1));
  }
  let lost = deskMove(deskMove(deskStart(false), "push").desk, "notify").desk;
  lost = deskMove(lost, "printer").desk;
  expect(lost.printer).toBe("asleep");
  expect(lost.queue).toEqual([1]);
  const broken = deskMove(deskMove(deskStart(false), "printer").desk, "spurious").desk;
  expect(deskMove(broken, "printer").desk.printer).toBe("broken");
});

it("atomics: check-then-act can sell the last seat twice, compare_exchange never", () => {
  expect(seatOutcomes("check")).toEqual([-1, 0]);
  expect(seatOutcomes("cas")).toEqual([0]);
});

it("futures: get waits, deferred runs at get, exceptions arrive at get, get twice fails", () => {
  let f = futMove(futStart("async", false), "start").fut;
  expect(futMove(f, "get").goal).toBe("wait");
  f = futMove(futMove(f, "task").fut, "task").fut;
  const got = futMove(f, "get");
  expect(got.fut.out).toEqual(["price: 39"]);
  expect(futMove(got.fut, "get").goal).toBe("twice");
  const d = futMove(futStart("deferred", false), "start").fut;
  expect(futMove(d, "task").fut.task).toBe(0);
  expect(futMove(d, "get")).toMatchObject({ goal: "deferred", fut: { ranInMain: true } });
  let t = futMove(futStart("async", true), "start").fut;
  t = futMove(futMove(t, "task").fut, "task").fut;
  expect(futMove(t, "get")).toMatchObject({ goal: "catch", fut: { out: ["caught: no sensor"] } });
});

it("design cards: every card has exactly one fitting answer", () => {
  PATTERN_CARDS.forEach((_, i) => expect(PATTERNS.filter((p) => pickPattern(i, p).right)).toHaveLength(1));
  ERROR_CARDS.forEach((_, i) => expect(ERROR_TOOLS.filter((t) => chooseTool(i, t).right)).toHaveLength(1));
});

it("stable interfaces: the old caller builds or fails as with the real compiler", async () => {
  for (const c of Object.keys(BREAK_CHANGES) as BreakChange[]) {
    const mine = breakResult(c), r = await run(breakProgram(c));
    if (mine.builds) expect(r, c).toMatchObject({ status: "ok", stdout: `${mine.out}\n`, diagnostics: [] });
    else {
      expect(r.status, c).toBe("compile_error");
      expect(r.diagnostics.find((x) => x.severity === "error")?.message ?? "", c).toMatch(c === "param" ? /too few arguments/ : /‘price’ was not declared/);
    }
  }
}, 120_000);

it("value types: the calls compile or fail as with the real compiler", async () => {
  for (const kind of ["int", "explicit", "implicit"] as StrongKind[]) for (const call of STRONG_CALLS) {
    const s = { kind, call }, mine = strongResult(s), r = await run(strongProgram(s));
    if (mine.builds) expect(r, JSON.stringify(s)).toMatchObject({ status: "ok", stdout: `${mine.out}\n`, diagnostics: [] });
    else expect(r.status, JSON.stringify(s)).toBe("compile_error");
  }
}, 120_000);
