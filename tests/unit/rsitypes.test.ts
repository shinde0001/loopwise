import { describe, expect, it } from "vitest";
import {
  ADVICE_PICKS, ADVICE_RS, type Case, DERIVES, deriveProgram, deriveResult, ERROR_CASES, FARE_PICKS, FARE_RS, type IntType, lineOf,
  NEW_CASES, OPTION_VALUES, parseProgram, parseScreen, RESULT_VALUES, SELF_CASES, SITUATIONS, STATUS_PICKS, STATUS_RS, toolProgram, toolResult, TOOLS, USES,
} from "@/components/lesson/rsitypes";
import { runner } from "@/lib/runner";

const run = (code: string, stdin = "") => runner.run({ language: "rust", code, stdin });
const errors = (r: Awaited<ReturnType<typeof run>>) => r.diagnostics.filter((d) => d.severity === "error").map((d) => d.message);

async function cases(list: readonly Case[]) {
  for (const c of list) {
    const r = await run(c.code);
    if (c.says) { expect([c.id, r.status]).toEqual([c.id, "compile_error"]); expect([c.id, errors(r)[0]]).toEqual([c.id, expect.stringContaining(c.says)]); }
    else { expect([c.id, r.status, r.stdout]).toEqual([c.id, "ok", c.shows]); expect([c.id, r.diagnostics]).toEqual([c.id, []]); }
  }
}

describe("the case labs", () => {
  it("self: every case behaves as the lab says", () => cases(SELF_CASES), 200_000);
  it("new: every case behaves as the lab says", () => cases(NEW_CASES), 200_000);
  it("own errors: every case behaves as the lab says", () => cases(ERROR_CASES), 200_000);
});

describe("the derive lab", () => {
  it("knows what each derive allows", async () => {
    const sets = [[], ["Debug"], ["Clone"], ["PartialEq"], ["Clone", "Copy"], ["Debug", "Clone", "Copy", "PartialEq"]] as const;
    for (const on of sets) for (const u of USES) {
      const r = await run(deriveProgram(on, false, u.id));
      const want = deriveResult(on, false, u.id);
      if (want.says) { expect([on, u.id, r.status]).toEqual([on, u.id, "compile_error"]); expect(errors(r)[0]).toContain(want.says); }
      else { expect([on, u.id, r.stdout]).toEqual([on, u.id, want.shows]); expect(r.diagnostics).toEqual([]); }
    }
  }, 400_000);
  it("knows the rules of Copy", async () => {
    for (const [on, port] of [[["Copy"], false], [["Clone", "Copy"], true], [["Debug", "Clone"], true], [[...DERIVES], true]] as const) for (const u of ["debug", "copy"] as const) {
      const r = await run(deriveProgram(on, port, u));
      const want = deriveResult(on, port, u);
      if (want.says) { expect([on, port, u, r.status]).toEqual([on, port, u, "compile_error"]); expect(errors(r)[0]).toContain(want.says); }
      else expect([on, port, u, r.stdout]).toEqual([on, port, u, want.shows]);
    }
  }, 200_000);
});

describe("the arm labs", () => {
  const check = async (code: string, arm: string, out: string) => {
    expect(lineOf(code, arm)).toBeGreaterThan(0);
    expect(code.split("\n").filter((l) => l.includes(arm)).length).toBe(1);
    const r = await run(code);
    expect([arm, r.status, r.stdout]).toEqual([arm, "ok", out]);
  };
  it("status: every value shows what the lab says", async () => { for (const p of STATUS_PICKS) await check(STATUS_RS(p.value), p.arm, p.out); }, 200_000);
  it("patterns: the first arm that fits", async () => {
    for (const p of ADVICE_PICKS) await check(ADVICE_RS(p.wind, p.late), p.arm, p.out);
    expect((await run(ADVICE_RS(1, null))).diagnostics).toEqual([]);
  }, 200_000);
  it("question mark: the function stops where the lab says", async () => {
    for (const p of FARE_PICKS) await check(FARE_RS(p.adults, p.children), p.arm, p.out);
    expect((await run(FARE_RS("1", "1"))).diagnostics).toEqual([]);
  }, 200_000);
});

describe("the parse lab", () => {
  it("gives what the standard library gives", async () => {
    const texts = ["12", "", " 7", "7 ", "+5", "-3", "300", "255", "256", "4.0", "-", "+", "0012", "seven", "-0", "99999999999", "-2147483649", "2147483647", "2147483648", "4294967296", "\"x\\"];
    for (const ty of ["u8", "u32", "i32"] as IntType[]) for (const t of texts) {
      const r = await run(parseProgram(t, ty));
      expect([ty, t, r.stdout]).toEqual([ty, t, parseScreen(t, ty)]);
    }
  }, 600_000);
});

describe("the tool lab", () => {
  it("shows what Option and Result really give", async () => {
    for (const [values, tools] of [[OPTION_VALUES, TOOLS.option], [RESULT_VALUES, TOOLS.result]] as const) for (const v of values) for (const t of tools) {
      const r = await run(toolProgram(v, t));
      expect([v, t, r.stdout]).toEqual([v, t, toolResult(v, t) + "\n"]);
      expect([v, t, r.diagnostics]).toEqual([v, t, []]);
    }
  }, 600_000);
});

describe("the judge lab", () => {
  it("has both answers and a reason for each", () => {
    expect(SITUATIONS.some((s) => s.panic) && SITUATIONS.some((s) => !s.panic)).toBe(true);
    for (const s of SITUATIONS) expect(s.why.length).toBeGreaterThan(20);
  });
});
