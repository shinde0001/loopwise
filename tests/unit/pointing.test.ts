import { expect, it } from "vitest";
import { SORT_LISTS, SORT_RULES, sortWith, type SortList, type SortRule, CHAIN_ORDERS, CHAIN_START, follow, CONST_DECLS, CONST_ORDERS, constGoals, constVerdict, walk, walkAddress, walkPlace, WALK_BASE, WALK_ORDERS, WALK_TYPES, type WalkType } from "@/components/lesson/pointing";
import { runner } from "@/lib/runner";

const main = (body: string, head = "") => `#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n${head}\nint main(void) {\n${body}\nreturn 0;\n}`;
const run = (body: string, head = "") => runner.run({ language: "c", code: main(body, head), stdin: "" });

it("the pointer walk moves like real pointers, for every type", async () => {
  const orders = WALK_ORDERS;
  // Every sequence of three orders that stays inside the array or one past its end, as C allows.
  const ways = orders.flatMap((a) => orders.flatMap((b) => orders.map((c) => [a, b, c])))
    .filter((w) => w.reduce<number[]>((s, o) => [...s, walk(s.at(-1)!, o)], [0]).every((i) => walkPlace(i) !== "out"));
  for (const type of Object.keys(WALK_TYPES) as WalkType[]) {
    const r = await run(ways.map((w) => `{ ${type} a[4] = {0}; ${type} *p = a;\n${w.join("\n")}\nprintf("%td %td\\n", p - a, (char *)p - (char *)a); }`).join("\n"));
    expect(r.status).toBe("ok");
    expect(r.stdout.trim().split("\n")).toEqual(ways.map((w) => {
      const i = w.reduce((x, o) => walk(x, o), 0);
      return `${i} ${walkAddress(type, i) - WALK_BASE}`;
    }));
  }
}, 60_000);

it("knows which places may be read", () => {
  expect([-1, 0, 3, 4, 5].map(walkPlace)).toEqual(["out", "in", "in", "end", "out"]);
});

it("the const lab answers like gcc for every declaration and order", async () => {
  for (const d of CONST_DECLS) for (const o of CONST_ORDERS) {
    const r = await run(`int balance = 240;\nint limit = 500;\n${d} = &balance;\n${o}\nprintf(" %d %d", balance, limit);`);
    const want = constVerdict(d, o);
    expect(r.status, `${d} / ${o}`).toBe(want ? "compile_error" : "ok");
    if (want) expect(r.diagnostics.map((x) => x.message.replace(/[\u2018\u2019]/g, "'")).join(" ")).toContain(want);
    else if (o === "*p = 5;") expect(r.stdout).toBe(" 5 500");
    else if (o.startsWith("printf")) expect(r.stdout).toBe("240 240 500");
  }
  const all = new Set(CONST_DECLS.flatMap((d) => CONST_ORDERS.map((o) => `${d}|${o}`)));
  expect(constGoals(all).filter(Boolean)).toHaveLength(4);
  expect(constGoals(new Set()).filter(Boolean)).toHaveLength(0);
}, 60_000);

it("the two arrows follow like real pointers to pointers", async () => {
  const ways = CHAIN_ORDERS.flatMap((a) => CHAIN_ORDERS.flatMap((b) => CHAIN_ORDERS.map((c) => [a, b, c])));
  const r = await run(ways.map((w) => `{ int a = 10; int b = 99; int *p = &a; int **pp = &p;\n${w.join("\n")}\nprintf("%d %d %d\\n", a, b, p == &b); }`).join("\n"));
  expect(r.stdout.trim().split("\n")).toEqual(ways.map((w) => { const m = w.reduce(follow, CHAIN_START); return `${m.a} ${m.b} ${m.p === "b" ? 1 : 0}`; }));
}, 60_000);

it("the sort lab sorts like the real qsort, and knows when the subtraction overflows", async () => {
  const head = `int dist(int v) { return v > 100 ? v - 100 : 100 - v; }\n${Object.entries(SORT_RULES).map(([n, body]) => `int ${n}(const void *a, const void *b) { const int *x = a; const int *y = b; ${body} }`).join("\n")}`;
  for (const list of Object.keys(SORT_LISTS) as SortList[]) for (const rule of Object.keys(SORT_RULES) as SortRule[]) {
    const values = SORT_LISTS[list];
    const r = await run(`int v[] = {${values.join(", ")}};\nqsort(v, ${values.length}, sizeof v[0], ${rule});\nfor (int i = 0; i < ${values.length}; i++) { printf("%d ", v[i]); }`, head);
    const want = sortWith(rule, values);
    if (want) { expect(r.status, `${list} ${rule}`).toBe("ok"); expect(r.stdout.trim()).toBe(want.join(" ")); }
    else { expect(r.status, `${list} ${rule}`).toBe("runtime_error"); expect(r.stderr).toMatch(/signed integer overflow/); }
  }
}, 60_000);
