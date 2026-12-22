import { describe, expect, it } from "vitest";
import { board, boardGoals, BRACKETS, bracketGoals, bracketRun, bracketText, castRun, FORMS, GROUPS, ROUNDERS, roundAll, roundGoals, STEP_ORDERS, stepGoalsCpp, TOTALS } from "@/components/lesson/cppcalculating";
import { runner } from "@/lib/runner";

const print = async (body: string) => {
  const r = await runner.run({ language: "cpp", stdin: "", code: `#include <cmath>\n#include <iostream>\nint main() {\n${body}\n}` });
  expect(r.status, JSON.stringify(r)).toBe("ok");
  return r.stdout;
};
const reached = (all: (string | false)[]) => all.filter(Boolean);

it("the platform divides like C++, for every setting", async () => {
  const mine: string[] = [], won = new Set<unknown>();
  for (const seats of [5, 8, 12]) for (let guests = 0; guests <= 60; guests++) {
    const whole = board({ guests, seats, point: false });
    mine.push(`${whole.shown} ${whole.left} ${board({ guests, seats, point: true }).shown}`);
    for (const point of [true, false]) reached(boardGoals({ guests, seats, point })).forEach((g) => won.add(g));
  }
  const real = await print("for (int seats : {5, 8, 12}) for (int guests = 0; guests <= 60; guests++) std::cout << guests / seats << ' ' << guests % seats << ' ' << guests * 1.0 / seats << '\\n';");
  expect(real.trim().split("\n")).toEqual(mine);
  expect(won.size).toBe(4);
}, 60_000);

describe("one place, many orders", () => {
  it("follows real C++, below zero too", async () => {
    const real = await print(STEP_ORDERS.map((o) => `for (int i = -25; i <= 25; i++) { int load = i; ${o.code} std::cout << load << ' '; }`).join("\n"));
    expect(real.trim().split(" ").map(Number)).toEqual(STEP_ORDERS.flatMap((o) => Array.from({ length: 51 }, (_, i) => o.run(i - 25))));
    for (const o of STEP_ORDERS) for (let i = -25; i <= 25; i++) expect(Object.is(o.run(i), -0)).toBe(false);
  });
  it("can reach every goal from 5", () => {
    const won = new Set<unknown>(), seen = new Set([5]);
    let now = [5];
    for (let steps = 1; steps <= 5; steps++) {
      const next: number[] = [];
      for (const n of now) STEP_ORDERS.forEach((o, k) => { reached(stepGoalsCpp(n, k, steps)).forEach((g) => won.add(g)); const v = o.run(n); if (!seen.has(v)) { seen.add(v); next.push(v); } });
      now = next;
    }
    expect([...won].sort()).toEqual(["fifty", "half", "same", "zero"]);
  });
}, 60_000);

it("the conversion lab stores what C++ stores", async () => {
  const code: string[] = [], mine: string[] = [], won = new Set<unknown>();
  for (const total of TOTALS) for (const guests of GROUPS) FORMS.forEach((f, form) => { for (const place of ["int", "double"] as const) {
    code.push(`{ int total = ${total}; int guests = ${guests}; ${place} average = ${f}; std::cout << average << '\\n'; }`);
    const r = castRun(total, guests, form, place);
    mine.push(r.shown); reached(r.goals).forEach((g) => won.add(g));
  } });
  expect((await print(code.join("\n"))).trim().split("\n")).toEqual(mine);
  expect(won.size).toBe(4);
}, 60_000);

it("the brackets give what C++ calculates", async () => {
  const real = await print(BRACKETS.map((p) => `std::cout << ${bracketText(p)} << '\\n';`).join("\n"));
  expect(real.trim().split("\n").map(Number)).toEqual(BRACKETS.map((p) => bracketRun(p).value));
  expect(new Set(BRACKETS.flatMap((p) => reached(bracketGoals(p)))).size).toBe(3);
  expect(BRACKETS.every((p) => bracketRun(p).steps.length === 3)).toBe(true);
}, 60_000);

it("the four ways to round print what C++ prints", async () => {
  const ts = Array.from({ length: 25 }, (_, i) => (i - 12) / 4);
  const real = await print(`for (int i = -12; i <= 12; i++) { double t = i / 4.0; std::cout ${ROUNDERS.map((f) => `<< ${f} << ' '`).join(" ")} << '\\n'; }`);
  expect(real.trim().split("\n").map((l) => l.trim())).toEqual(ts.map((t) => roundAll(t).join(" ")));
  expect(new Set(ts.flatMap((t) => reached(roundGoals(t)))).size).toBe(4);
}, 60_000);
