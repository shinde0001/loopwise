import { describe, expect, it } from "vitest";
import { afterCall, binaryLooks, CALLS, cellAt, linearLooks, ROW, SORTED, TABLE, useElement, USES } from "@/components/lesson/collecting";
import { explainRun } from "@/lib/diagnostics/explain";
import { runner } from "@/lib/runner";

const run = (body: string, top = "") => runner.run({ language: "c", stdin: "", code: `#include <stdio.h>\n${top}\nint main(void) {\n${body}\nreturn 0;\n}` });
const list = (a: readonly number[]) => `{${a.join(", ")}}`;

it("one element behaves as in C, inside and outside the array", async () => {
  const body = USES.map((u, k) => `for (int i = 0; i < 5; i++) { int amounts[5] = ${list(ROW)}; ${k ? u.code : ""} for (int j = 0; j < 5; j++) printf("%d ", amounts[j]); }`).join("\n");
  const mine = USES.map((_, k) => ROW.map((_, i) => useElement(ROW, i, k).row.join(" ") + " ").join("")).join("");
  expect((await run(body)).stdout).toBe(mine);
  for (const i of [-1, 5]) {
    expect(useElement(ROW, i, 1)).toEqual({ inside: false, row: [...ROW], shows: "" });
    expect(explainRun(await run(`int amounts[5] = ${list(ROW)}; int i = ${i};\n${USES[0].code}`))[0].mistake).toBe("out-of-bounds");
  }
}, 30_000);

it("a call changes the array exactly as the real function does", async () => {
  const row = [120, 40, 300];
  const call = (kind: number, n: number) => run(`int amounts[3] = ${list(row)};\n${CALLS[kind].call(n)}\nprintf("%d %d %d", amounts[0], amounts[1], amounts[2]);`, CALLS[kind].code);
  expect((await call(0, 3)).stdout).toBe(afterCall(row, 0, 3).row.join(" "));
  for (const n of [0, 2, 3]) expect((await call(1, n)).stdout).toBe(afterCall(row, 1, n).row.join(" "));
  expect(afterCall(row, 1, 4).end).toBe("outside");
  expect((await call(1, 4)).status).toBe("runtime_error");
  expect(afterCall(row, 2, 3).end).toBe("refused");
  expect((await call(2, 3)).status).toBe("compile_error");
}, 60_000);

it("both searches look at the same places as the real ones", async () => {
  const wanted = [...SORTED, 150, 300];
  const r = await run(`int a[16] = ${list(SORTED)}; int w[${wanted.length}] = ${list(wanted)};
for (int q = 0; q < ${wanted.length}; q++) {
  int low = 0, high = 15;
  while (low <= high) { int m = low + (high - low) / 2; printf("%d ", m); if (a[m] == w[q]) break; if (a[m] < w[q]) low = m + 1; else high = m - 1; }
  int looks = 0; for (int i = 0; i < 16; i++) { looks++; if (a[i] == w[q]) break; } printf("%d|", looks);
}`);
  expect(r.stdout).toBe(wanted.map((w) => `${binaryLooks(SORTED, w).map((x) => x.middle).join(" ")} ${linearLooks(SORTED, w).length}|`).join(""));
  // Every goal of the race can be reached.
  expect(SORTED.some((w) => binaryLooks(SORTED, w).length === 1)).toBe(true);
  expect(SORTED.some((w) => linearLooks(SORTED, w).length < binaryLooks(SORTED, w).length)).toBe(true);
});

it("a table lies in memory row by row", async () => {
  const r = await run(`int t[3][4] = {${TABLE.map(list).join(", ")}};\nfor (int r = 0; r < 3; r++) for (int c = 0; c < 4; c++) printf("%d ", (int)(&t[r][c] - &t[0][0]));`);
  expect(r.stdout.trim()).toBe(TABLE.flatMap((x, i) => x.map((_, k) => cellAt(i, k).place)).join(" "));
  expect([cellAt(2, 3).kind, cellAt(0, 4).kind, cellAt(2, 4).kind, cellAt(3, 0).kind]).toEqual(["inside", "neighbour", "outside", "outside"]);
  expect((await run(`int t[3][4] = {0}; int c = 4;\nprintf("%d", t[0][c]);`)).status).toBe("runtime_error");
});

describe("mistakes with arrays get the right explanation", () => {
  const cases: [string, string, string, string?][] = [
    ["list after the declaration", "int a[3];\na = {1, 2, 3};", "list-after-declaration"],
    ["too many values", 'int a[2] = {1, 2, 3};\nprintf("%d", a[0]);', "too-many-values"],
    ["const as a length", 'const int n = 3;\nint a[n] = {0};\nprintf("%d", a[0]);', "array-size"],
    ["round brackets", 'int a[3] = {0};\nprintf("%d", a(1));', "array-parentheses"],
    ["sizeof of a parameter", 'int a[9] = {0};\nprintf("%d", len(a));', "sizeof-parameter", "int len(const int a[]) { return sizeof(a) / sizeof(a[0]); }"],
    ["brackets in a call", 'int a[3] = {0};\nprintf("%d", f(a[]));', "empty-brackets", "int f(const int a[]) { return a[0]; }"],
    ["comma in the brackets", 'int t[2][2] = {{1, 2}, {3, 4}};\nprintf("%d", t[0, 1]);', "comma-index"],
    ["no columns", 'int t[2][2] = {{1, 2}, {3, 4}};\nprintf("%d", f(t));', "columns-missing", "int f(int t[][]) { return t[0][0]; }"],
  ];
  for (const [name, body, mistake, top] of cases) it(name, async () => expect(explainRun(await run(body, top)).map((e) => e.mistake)).toContain(mistake));
});
