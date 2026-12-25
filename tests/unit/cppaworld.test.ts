import { expect, it } from "vitest";
import { REVIEW_CODE, REVIEW_FINDINGS, reviewScore, buggyCabins, cabinsFail, HAND_CHOICES, randomGroups, rightCabins, shrinkGroup, cacheWalk, walkProgram, benchTimes, mean, median, TRUE_TIME, tripProgram, tripResult, COUNTER_PLANS, ORDERS, type Query, queryProgram, queryRows, SELECTS, WHERES, frame, FRAME_TEXT, framePieces, frameProgram, type Line, lineProgram, lineResult, SERVER_PLANS } from "@/components/lesson/cppaworld";
import { runner } from "@/lib/runner";

const run = (code: string) => runner.run({ language: "cpp", stdin: "", code });

it("the phone line shows what the real program does, for all 12 plans", async () => {
  for (const listen of [true, false]) for (const server of Object.keys(SERVER_PLANS) as Line["server"][]) for (const counter of Object.keys(COUNTER_PLANS) as Line["counter"][]) {
    const l = { listen, server, counter }, mine = lineResult(l), r = await run(lineProgram(l));
    expect(r.diagnostics, JSON.stringify(l)).toEqual([]);
    if (mine.kind === "wait") expect(r.status, JSON.stringify(l)).toBe("timeout");
    else expect(r, JSON.stringify(l)).toMatchObject({ status: "ok", stdout: mine.screen + "\n" });
  }
}, 120_000);

it("the line reader of the lab finds the same orders as the real class", async () => {
  for (const cuts of [[], [7, 12], [3], [1, 2, 3, 4, 5], [6, 7, 11, 12, 18], [10, 15]]) {
    const steps = frame(FRAME_TEXT, cuts, "line"), r = await run(frameProgram(framePieces(FRAME_TEXT, cuts)));
    expect(r.stdout).toBe(steps.map((s) => s.found.map((f) => `[${f}]`).join("") + ` waiting [${s.waiting}]\n`).join(""));
    expect(frame(FRAME_TEXT, cuts, "read").map((s) => s.piece).join("")).toBe(FRAME_TEXT);
  }
}, 120_000);

it("the table gives the same rows as SQLite, for every question", async () => {
  for (const select of Object.keys(SELECTS) as Query["select"][]) for (const where of Object.keys(WHERES) as Query["where"][]) for (const order of Object.keys(ORDERS) as Query["order"][]) {
    const q = { select, where, order }, r = await run(queryProgram(q));
    expect(r.status, JSON.stringify(q)).toBe("ok");
    expect(r.stdout, JSON.stringify(q)).toBe(queryRows(q).map((x) => x.join("|") + "\n").join(""));
  }
}, 120_000);

it("the trip ends in the database as the lab says, also after a crash", async () => {
  for (const transaction of [true, false]) for (const seats of [1, 2, 3] as const) for (const crash of [true, false]) {
    const t = { transaction, seats, crash }, mine = tripResult(t), r = await run(tripProgram(t));
    expect(r, JSON.stringify(t)).toMatchObject({ status: "ok", stdout: `up: ${mine.up}, down: ${mine.down}\n`, diagnostics: [] });
  }
}, 120_000);

it("the stopwatch lab sums up honestly, and its goals can be reached", () => {
  expect(median([30, 10, 20])).toBe(20);
  expect(median([40, 10, 30, 20])).toBe(25);
  expect(mean([1, 2, 3])).toBe(2);
  const one = new Set(Array.from({ length: 5 }, (_, i) => benchTimes({ rounds: 1, busy: false, warm: true, seed: i + 1 })[0]));
  expect(one.size).toBeGreaterThan(1);
  let pulled = false, steady = false, cold = false;
  for (let seed = 1; seed <= 20; seed++) {
    const busy = benchTimes({ rounds: 25, busy: true, warm: true, seed });
    if (mean(busy) >= median(busy) * 1.2) pulled = true;
    if (Math.abs(median(busy) - TRUE_TIME) <= TRUE_TIME * 0.1 && busy.some((t) => t > 200)) steady = true;
    const c = benchTimes({ rounds: 5, busy: false, warm: false, seed });
    if (c[0] === Math.max(...c)) cold = true;
    expect(benchTimes({ rounds: 5, busy: false, warm: true, seed }).every((t) => t >= 96 && t <= 106)).toBe(true);
  }
  expect([pulled, steady, cold]).toEqual([true, true, true]);
});

it("the grid walk counts the same misses as a real C++ model", async () => {
  for (const order of ["rows", "cols"] as const) for (const capacity of [2, 4, 8, 16]) {
    const w = cacheWalk(order, capacity), r = await run(walkProgram(order, capacity));
    expect(r.stdout).toBe(w.miss.map((m) => (m ? "M" : "h")).join("") + "\n");
  }
  expect([cacheWalk("rows", 2).misses, cacheWalk("cols", 2).misses, cacheWalk("cols", 16).misses]).toEqual([16, 64, 16]);
}, 120_000);

it("the test lab finds the bug of the lesson, and shrinks it to the empty group", () => {
  expect(HAND_CHOICES.filter((g) => !cabinsFail(g))).toEqual([1, 3, 5, 6, 9, 10]);
  expect([buggyCabins(8), rightCabins(8), buggyCabins(0), rightCabins(0)]).toEqual([3, 2, 1, 0]);
  const found = Array.from({ length: 5 }, (_, i) => randomGroups(i + 1, 20).find(cabinsFail));
  expect(found.some((f) => f !== undefined)).toBe(true);
  for (const f of found) if (f !== undefined) expect(shrinkGroup(f)).toBe(0);
});

it("the change for review really has the bug that the lab names, and the fix works", async () => {
  const code = REVIEW_CODE.join("\n");
  expect(REVIEW_CODE[11]).toContain("<= list.size()");
  const broken = await run(code);
  expect(broken.status).toBe("runtime_error");
  const fixed = await run(code.replace("i <= list.size()", "i < list.size()"));
  expect(fixed).toMatchObject({ status: "ok", stdout: "5\nSELECT * FROM booking WHERE name = 'Weber'\n", diagnostics: [] });
  expect(reviewScore(REVIEW_FINDINGS)).toEqual({ found: 4, right: 4, false: 0, total: 4 });
  expect(reviewScore({ 12: "wrong", 3: "nit" })).toEqual({ found: 1, right: 1, false: 1, total: 4 });
}, 120_000);
