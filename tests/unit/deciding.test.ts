import { describe, expect, it } from "vitest";
import { allRight, compare, CUSTOMERS, desk, guard, join, PAIRS, pressed, shortFee, SIGNS, TESTS, wrongRows, type Join } from "@/components/lesson/deciding";
import { explainRun } from "@/lib/diagnostics/explain";
import { runner } from "@/lib/runner";

const main = (body: string) => `#include <stdio.h>\nint main(void) {\n${body}\nreturn 0;\n}`;
const run = (body: string) => runner.run({ language: "c", code: main(body), stdin: "" });
const out = async (body: string) => { const r = await run(body); expect(r.status).toBe("ok"); return r.stdout.trim().split("\n"); };

/* Every rule of the interactive parts is compared with what a real C program does. */
describe("the parts of the module Decisions behave like C", () => {
  it("comparisons", async () => {
    const pairs = [[50, 240], [240, 240], [300, 240], [-5, 0]];
    const body = pairs.flatMap(([a, b]) => SIGNS.map((s) => `{ int a = ${a}, b = ${b}; int r = a ${s} b; printf("%d %d\\n", r, a); (void)b; }`)).join("\n");
    expect(await out(body)).toEqual(pairs.flatMap(([a, b]) => SIGNS.map((s) => { const r = compare(a, s, b); return `${r.answer} ${r.left}`; })));
  });
  it("the withdrawal desk", async () => {
    const people = [[240, 50], [240, 240], [240, 241], [900, 501], [900, 500], [240, 600], [240, 0], [240, -5]];
    const chain = (first: boolean) => {
      const poor = `else if (a > b) printf("Not enough money.\\n");`, much = `else if (a > 500) printf("Too much for one day.\\n");`;
      return `if (a <= 0) printf("Please choose an amount.\\n"); ${first ? much + poor : poor + much} else printf("Please take your notes.\\n");`;
    };
    for (const first of [false, true]) {
      expect(await out(people.map(([b, a]) => `{ int a = ${a}, b = ${b}; ${chain(first)} }`).join("\n"))).toEqual(people.map(([b, a]) => desk(b, a, first).say));
    }
    expect(desk(240, 600, false).branches.map((x) => x.state)).toEqual(["no", "yes", "not asked"]);
    expect(desk(240, 600, true).say).not.toBe(desk(240, 600, false).say);
  });
  it("truth tables", async () => {
    for (const s of ["&&", "||"] as Join[]) {
      const real = await out(PAIRS.map(([l, r]) => `{ int l = ${l}, r = ${r}; printf("%d\\n", l ${s} r); }`).join("\n"));
      expect(PAIRS.map(([l, r]) => String(join(l, s, r)))).toEqual(real);
      expect(wrongRows(s, real.map(Number))).toEqual([]);
    }
    expect(wrongRows("&&", [0, 1, 0, null])).toEqual([2, 4]);
  });
  it("the division that is never done", async () => {
    for (const visits of [0, 4, 12]) for (const first of [true, false]) {
      const g = guard(600, visits, first);
      const test = first ? "visits != 0 && total / visits > 100" : "total / visits > 100 && visits != 0";
      const r = await run(`int total = 600, visits = ${visits};\nprintf("%d\\n", ${test});`);
      expect(r.status === "runtime_error").toBe(g.crash);
      if (!g.crash) expect(r.stdout.trim()).toBe(String(g.answer));
    }
    expect(guard(600, 0, true)).toMatchObject({ skipped: true, crash: false });
    expect(guard(600, 4, true).asked).toHaveLength(2);
  });
  it("switch with and without break", async () => {
    for (const breaks of [[true, true, true], [false, true, true], [false, false, false], [true, false, true]]) {
      const b = (i: number) => (breaks[i] ? "break;" : "");
      const body = (k: number) => `{ int key = ${k}; switch (key) { case 1: printf("0"); ${b(0)} case 2: printf("1"); ${b(1)} case 3: printf("2"); ${b(2)} default: printf("3"); } printf("\\n"); }`;
      expect(await out([1, 2, 3, 7].map(body).join("\n"))).toEqual([1, 2, 3, 7].map((k) => pressed(k, breaks).join("")));
    }
  });
  it("the short if", async () => {
    const all = TESTS.flatMap((t, i) => [0, 2].flatMap((y) => [0, 2].flatMap((n) => CUSTOMERS.map((c) => ({ t, i, y, n, a: c.amount })))));
    expect(await out(all.map((x) => `{ int amount = ${x.a}; printf("%d\\n", ${x.t} ? ${x.y} : ${x.n}); }`).join("\n"))).toEqual(all.map((x) => String(shortFee(x.i, x.y, x.n, x.a))));
    expect(allRight(0, 0, 2) && allRight(1, 2, 0)).toBe(true);
    expect(allRight(2, 0, 2)).toBe(false);
  });
});

describe("typical mistakes with decisions are explained", () => {
  const start = "int a = 5; int b = 0; int c = 2; char k = 'y';\nprintf(\"%d%d%d%c\\n\", a, b, c, k);\n";
  const cases: [string, string, string, number][] = [
    ["a < b < c", "if (1 < a < b) { printf(\"x\"); }", "chained-comparison", 5],
    ["=>", "if (a => b) { printf(\"x\"); }", "comparison-form", 5],
    ["a test without a left side", "if (a > 1 && < 10) { printf(\"x\"); }", "comparison-form", 5],
    ["a letter in double quotes", "if (k == \"y\") { printf(\"x\"); }", "char-quotes", 5],
    ["dangling else", "if (a > 1)\nif (b > 1) printf(\"x\");\nelse printf(\"y\");", "dangling-else", 5],
    ["else after two statements", "if (a > 1) {\nprintf(\"x\"); }\nprintf(\"z\");\nelse { printf(\"y\"); }", "else-alone", 8],
    ["else with a test", "if (a > 1) { printf(\"x\"); }\nelse (a > 0) { printf(\"y\"); }", "else-condition", 6],
    ["& for &&", "if (a > 1 & b < 5) { printf(\"x\"); }", "bitwise-and", 5],
    ["&& inside ||", "if (a == 1 || b == 0 && c == 9) { printf(\"x\"); }", "and-or-mixed", 5],
    ["! on the left side only", "if (!a == c) { printf(\"x\"); }", "not-precedence", 5],
    ["missing break", "switch (a) {\ncase 5: printf(\"x\");\ncase 6: printf(\"y\");\n}", "missing-break", 6],
    ["a variable as case", "switch (a) {\ncase b: printf(\"x\");\n}", "case-constant", 6],
    ["the same case twice", "switch (a) {\ncase 1: break;\ncase 1: break;\n}", "case-twice", 7],
    ["switch on a double", "double d = 1.5;\nswitch (d) { case 1: break; }", "switch-type", 6],
    ["case with ;", "switch (a) {\ncase 1; break;\n}", "case-colon", 6],
    ["misspelled default", "switch (a) {\ncase 1: break;\ndefualt: printf(\"x\");\n}", "label-typo", 7],
    ["short if without :", "int f = a > 1 ? 0;\nprintf(\"%d\", f);", "ternary-form", 5],
  ];
  for (const [name, body, mistake, line] of cases) it(name, async () => {
    const all = explainRun(await run(start + body));
    const e = all.find((x) => x.mistake === mistake);
    expect(e, JSON.stringify(all.map((x) => [x.mistake, x.original]))).toBeDefined();
    expect(e!.line).toBe(line);
    expect(all[0].mistake).toBe(mistake);
  });
});
