import { expect, it } from "vitest";
import {
  ACCESS_LINES, accessProgram, accessResult, compareProgram, compareResult, KEYS, KEYWORDS, LABELS, type Labels, MAKE_LINES, makeProgram, makeResult, ONES,
  PARAMS, promiseProgram, promiseResult, RULE_ORDERS, RULE_START, ruleHolds, ruleProgram, ruleStep, type RuleChecks, type RuleOrder, type SortKey, ACTIONS,
} from "@/components/lesson/cppiclasses";
import { runner } from "@/lib/runner";

const run = (code: string) => runner.run({ language: "cpp", stdin: "", code });
const firstError = (r: Awaited<ReturnType<typeof run>>) => r.diagnostics.find((d) => d.severity === "error")?.message ?? "";

it("allows and refuses access like the compiler, for all 24 programs", async () => {
  for (const keyword of KEYWORDS) for (const labels of Object.keys(LABELS) as Labels[]) for (const line of ACCESS_LINES) {
    const a = { keyword, labels, line }, mine = accessResult(a), r = await run(accessProgram(a));
    if ("out" in mine) expect(r, JSON.stringify(a)).toMatchObject({ status: "ok", stdout: `${mine.out} guests\n`, diagnostics: [] });
    else expect(firstError(r), JSON.stringify(a)).toMatch(mine.refused === "board" ? /‘bool Cabin::board\(int\)’ is private/ : /‘int Cabin::guests_’ is private/);
  }
}, 240_000);

it("makes cabins like the compiler, for all 30 programs", async () => {
  for (const one of Object.keys(ONES) as (keyof typeof ONES)[]) for (const two of [false, true]) for (const line of MAKE_LINES) {
    const m = { one, two, line }, mine = makeResult(m), r = await run(makeProgram(m));
    if (mine) expect(r, JSON.stringify(m)).toMatchObject({ status: "ok", stdout: `Cabin ${mine[0]}: ${mine[1]} seats\n`, diagnostics: [] });
    else expect(r.status, JSON.stringify(m)).toBe("compile_error");
  }
}, 240_000);

it("checks const promises like the compiler, for all 24 programs", async () => {
  for (const number of [false, true]) for (const board of [false, true]) for (const param of PARAMS) for (const action of Object.keys(ACTIONS) as (keyof typeof ACTIONS)[]) {
    const p = { number, board, param, action }, mine = promiseResult(p), r = await run(promiseProgram(p));
    if ("out" in mine) expect(r, JSON.stringify(p)).toMatchObject({ status: "ok", stdout: `${mine.out}\n`, diagnostics: [] });
    else expect(firstError(r), JSON.stringify(p)).toMatch(mine.refused === "body" ? /in read-only object/ : /discards qualifiers/);
  }
}, 240_000);

it("keeps or breaks the rule like the real class, with every set of checks", async () => {
  const orders: RuleOrder[] = [...RULE_ORDERS, ["leave", 4], ["refit", 4], ["board", 6], ["leave", 9], ["refit", 0], ["board", 3]];
  for (const board of [false, true]) for (const leave of [false, true]) for (const refit of [false, true]) {
    const checks: RuleChecks = { board, leave, refit };
    let s = RULE_START;
    const lines = orders.map((o) => { const r = ruleStep(s, checks, o); s = r.state; return `${r.done ? "ok" : "no"} ${s.seats} ${s.guests}`; });
    const r = await run(ruleProgram(checks, orders));
    expect(r, JSON.stringify(checks)).toMatchObject({ status: "ok", diagnostics: [] });
    expect(r.stdout.trim().split("\n")).toEqual(lines);
    if (board && leave && refit) expect(ruleHolds(s)).toBe(true);
  }
}, 240_000);

it("sorts and compares like std::sort and the real operators, for all 12 programs", async () => {
  for (const key of Object.keys(KEYS) as SortKey[]) for (const sign of ["<", ">"] as const) for (const equal of ["number", "all"] as const) {
    const c = { key, sign, equal }, mine = compareResult(c), r = await run(compareProgram(c));
    expect(r, JSON.stringify(c)).toMatchObject({ status: "ok", diagnostics: [] });
    expect(r.stdout).toBe(`${mine.order.join(" ")} \n${mine.same ? "same" : "different"}\n`);
  }
}, 240_000);
