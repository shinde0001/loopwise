import { expect, it } from "vitest";
import { BUGS, BUG_INPUTS, buggyFee, caught, cardExpired, checkPasses, EXPIRY, feeFor, FIRST_LINE, goodFee, LAB_CHECKS, monthName, runChecks, type Edge } from "@/components/lesson/testing";
import { runner } from "@/lib/runner";

const run = (code: string) => runner.run({ language: "c", code, stdin: "" });

it("the check lab prints what the real macro prints, for both versions and every set of checks", async () => {
  const subsets = Array.from({ length: 32 }, (_, n) => new Set([0, 1, 2, 3, 4].filter((i) => n & (1 << i))));
  const funcs: string[] = [], calls: string[] = [];
  for (const edge of ["lt", "le"] as Edge[]) subsets.forEach((on, n) => {
    const name = `t_${edge}_${n}`, op = edge === "lt" ? "<" : "<=";
    const lines = [...on].map((i) => `    CHECK_INT(${LAB_CHECKS[i][1]}, fee_for(${LAB_CHECKS[i][0]}));`);
    funcs.push(`static int fee_${name}(int amount) { if (amount ${op} 100) { return 2; } return amount / 20; }\n#define fee_for fee_${name}\nstatic void ${name}(void) {\n    checks = 0; failures = 0;\n#line ${FIRST_LINE}\n${lines.join("\n")}\n#line 1000\n    printf("%d checks, %d failed\\n", checks, failures);\n}\n#undef fee_for`);
    calls.push(`${name}();`);
  });
  const code = `#include <stdio.h>
static int checks = 0;
static int failures = 0;
static void check_int(int expected, int actual, const char *what, int line) {
    checks++;
    if (expected != actual) { failures++; printf("FAIL line %d: %s: expected %d, got %d\\n", line, what, expected, actual); }
}
#define CHECK_INT(expected, actual) check_int((expected), (actual), #actual, __LINE__)
${funcs.join("\n")}
int main(void) {\n${calls.join("\n")}\nreturn 0;\n}`;
  const r = await run(code);
  expect(r.status).toBe("ok");
  const want = (["lt", "le"] as Edge[]).flatMap((edge) => subsets.map((on) => { const x = runChecks(edge, on); return [...x.fails, x.summary].join("\n"); }));
  expect(r.stdout.trim().split("\n").join("\n")).toBe(want.join("\n"));
});

it("the bug catcher: the five wrong versions behave like the C code", async () => {
  const body = (b: number) => [
    "if (a <= 0) return -1; if (a < 100) return 2; int f = a / 20; return f > 50 ? 50 : f;",
    "if (a <= 0) return -1; if (a <= 100) return 2; return a / 20;",
    "if (a < 0) return -1; if (a <= 100) return 2; int f = a / 20; return f > 50 ? 50 : f;",
    "if (a <= 0) return -1; if (a <= 100) return 2; int f = a / 25; return f > 50 ? 50 : f;",
    "if (a <= 100) return 2; int f = a / 20; return f > 50 ? 50 : f;",
  ][b];
  const funcs = BUGS.map((_, b) => `static int bug${b}(int a) { ${body(b)} }`).join("\n");
  const good = "static int good(int a) { if (a <= 0) return -1; if (a <= 100) return 2; int f = a / 20; return f > 50 ? 50 : f; }";
  const prints = BUG_INPUTS.map((a) => `printf("%d %d %d %d %d %d\\n", good(${a}), ${BUGS.map((_, b) => `bug${b}(${a})`).join(", ")});`).join("\n");
  const r = await run(`#include <stdio.h>\n${funcs}\n${good}\nint main(void) {\n${prints}\nreturn 0;\n}`);
  expect(r.status).toBe("ok");
  expect(r.stdout.trim().split("\n")).toEqual(BUG_INPUTS.map((a) => [goodFee(a), ...BUGS.map((_, b) => buggyFee(b, a))].join(" ")));
  expect(caught([1, 50, 200])).toEqual([false, false, false, true, false]);
  expect(caught([0, 100, 101, 1100]).every(Boolean)).toBe(true);
  expect(caught([]).some(Boolean)).toBe(false);
});

it("the clock lab: the check passes in the last month only with the right comparison", () => {
  expect(monthName(0)).toBe("Jan 2026");
  expect(monthName(EXPIRY)).toBe("Dec 2026");
  expect(monthName(12)).toBe("Jan 2027");
  expect(checkPasses("gt", 10)).toBe(true);
  expect(checkPasses("gt", EXPIRY)).toBe(true);
  expect(checkPasses("gt", 12)).toBe(false);
  expect(checkPasses("ge", EXPIRY)).toBe(false);
  expect(cardExpired("gt", 5, 6)).toBe(true);
  expect(feeFor("le", 100)).toBe(2);
});
