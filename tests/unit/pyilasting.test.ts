import { describe, expect, it } from "vitest";
import { caught, found, HINT_CALLS, HINT_CODE, HalveLabPy, look, MUTANTS, RIGHT_FEE, rightFee, STEPS, TEST_VALUES, TIDY_STEPS, TIDY_TESTS, tidyCode, tidyResults, type Span, type Tidy } from "@/components/lesson/pyilasting";
import { runner } from "@/lib/runner";

const run = async (code: string) => {
  const r = await runner.run({ language: "python", stdin: "", code });
  expect(r.stderr).toBe("");
  return r.stdout.trim().split("\n");
};

it("type hints: every call prints what Python prints", async () => {
  const code = `${HINT_CODE}\n\n\nfor arg in [${HINT_CALLS.map((c) => c.arg).join(", ")}]:\n    try:\n        print(double(arg))\n    except TypeError:\n        print("TypeError")\n`;
  expect(await run(code)).toEqual(HINT_CALLS.map((c) => c.runs ?? "TypeError"));
});

it("broken versions behave like their Python text", async () => {
  const exprs = [RIGHT_FEE, ...MUTANTS.map((m) => m.code)];
  const code = exprs.map((e) => `print(*[${e} for m in [${TEST_VALUES.join(", ")}]])`).join("\n");
  expect(await run(code)).toEqual([rightFee, ...MUTANTS.map((m) => m.run)].map((f) => TEST_VALUES.map((v) => f(v)).join(" ")));
  expect(caught([10])).toEqual([false, false, false, false]);
  expect(caught([30, 31, 600])).toEqual([true, true, true, true]);
});

it("halving finds every broken step in at most three looks", () => {
  expect(HalveLabPy).toBeTypeOf("function");
  for (let bad = 1; bad <= STEPS; bad++) {
    let span: Span = { low: 0, high: STEPS }, looks = 0;
    while (!found(span)) { span = look(span, Math.floor((span.low + span.high) / 2), bad); looks++; }
    expect(span.high).toBe(bad);
    expect(looks).toBeLessThanOrEqual(3);
  }
});

describe("one step, then the tests", () => {
  const sets = Array.from({ length: 2 ** TIDY_STEPS.length }, (_, n) => TIDY_STEPS.filter((_, i) => n & (1 << i)).map((s) => s.id as Tidy));
  it("every version of the program gives the shown results in Python", async () => {
    const code = sets.map((done) => `${tidyCode(done)}\n\n\nprint(*[${done.includes("rename") ? "total_fees" : "f"}(t) for t in [${TIDY_TESTS.map((t) => `[${t.trips.join(", ")}]`).join(", ")}]])`).join("\n\n\n");
    expect(await run(code)).toEqual(sets.map((done) => tidyResults(done).join(" ")));
  });
  it("only the unsafe step breaks a test", () => {
    for (const done of sets) expect(tidyResults(done).every((g, i) => g === TIDY_TESTS[i].want)).toBe(!done.includes("compare"));
  });
});
