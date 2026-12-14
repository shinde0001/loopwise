import { describe, expect, it } from "vitest";
import { cDiv, choose, cRest, divide, LEFT, mix, parse, payGoals, payWith, ready, RIGHT, stepGoals, STEPS_OF_I, SUMS, value, type Node, type Place } from "@/components/lesson/calculating";
import { explainRun } from "@/lib/diagnostics/explain";
import { runner } from "@/lib/runner";

const main = (body: string) => `#include <stdio.h>\nint main(void) {\n${body}\nreturn 0;\n}`;
const c = async (body: string) => {
  const r = await runner.run({ language: "c", code: main(body), stdin: "" });
  expect(r.status, r.stderr + JSON.stringify(r.diagnostics)).toBe("ok");
  return r.stdout.trim();
};

describe("the parts calculate exactly as C does", () => {
  it("divides and takes the remainder, also with negative values", async () => {
    const pairs = [[7, 2], [-7, 2], [7, -2], [-7, -2], [0, -5], [3, 50], [-3, 50], [280, 50], [-6, 3], [999999, 7]];
    const out = await c(pairs.map(([a, b]) => `{ int a = ${a}, b = ${b}; printf("%d %d\\n", a / b, a % b); }`).join("\n"));
    expect(pairs.map(([a, b]) => `${cDiv(a, b)} ${cRest(a, b)}`).join("\n")).toBe(out);
    for (const [a, b] of pairs) expect(cDiv(a, b) * b + cRest(a, b)).toBe(a);
    expect(Object.is(cDiv(-3, 50), 0) && Object.is(cRest(-6, 3), 0)).toBe(true);
  });
  it("gives the same result as C for every mix of types", async () => {
    for (const place of ["int", "double"] as Place[]) for (const l of LEFT) for (const r of RIGHT) {
      const m = mix(l, r, place);
      const out = await c(`${place} x = ${l} / ${r}; printf("${place === "int" ? "%d" : "%.1f"} ${m.type === "int" ? "%d" : "%.1f"} %zu\\n", x, ${l} / ${r}, sizeof(${l} / ${r}));`);
      expect(`${m.kept} ${m.result} ${m.type === "int" ? 4 : 8}`, `${place} ${l} ${r}`).toBe(out);
    }
  });
  it("changes i and n as C does", async () => {
    for (const s of STEPS_OF_I) for (const i of [5, -5, 0]) {
      const r = s.run({ i, n: 3 });
      expect(`${r.i} ${r.n}`, s.code).toBe(await c(`int i = ${i}; int n = 3; ${s.code} printf("%d %d\\n", i, n);`));
    }
  });
  it("groups every line as C does", async () => {
    const more = [...SUMS, "2 + 3 * 4 - 5", "-(2 + 3) * 2", "100 / 10 / 5", "17 % 5 * 2", "- -3 - -4", "8 - (3 - 1)", "-7 % 3"];
    const out = (await c(more.map((s) => `printf("%d\\n", ${s});`).join("\n"))).split("\n");
    more.forEach((s, i) => expect(value(parse(s)), s).toBe(Number(out[i])));
  });
});

describe("note dispenser", () => {
  it("pays, keeps the rest and knows its goals", () => {
    expect(payWith(280, 50)).toEqual({ notes: 5, rest: 30 });
    expect(payWith(30, 50)).toEqual({ notes: 0, rest: 30 });
    expect(payGoals(280, [50, 50, 50, 50, 50, 20, 10], 0)).toEqual(["280"]);
    expect(payGoals(60, [20, 20, 20], 0)).toEqual(["60"]);
    expect(payGoals(60, [50, 10], 0)).toEqual([]);
    expect(payGoals(85, [50, 20, 10], 5)).toEqual(["rest"]);
    expect(payGoals(5, [], 5)).toEqual([]);
  });
});

describe("division lab", () => {
  it("knows the special cases", () => {
    expect(divide(17, 5)).toMatchObject({ whole: "3", rest: "2", goals: [] });
    expect(divide(-17, 5)).toMatchObject({ whole: "-3", rest: "-2", goals: ["minus"] });
    expect(divide(3, 5).goals).toEqual(["small"]);
    expect(divide(10, 5).goals).toEqual(["even"]);
    expect(divide(10, 0)).toMatchObject({ whole: "none", goals: ["zero"] });
  });
});

describe("counter lab", () => {
  it("can reach every goal from the start", () => {
    const found = new Set<string>(), seen = new Set(["5,0"]);
    let now = [{ i: 5, n: 0 }];
    for (let depth = 0; depth < 8 && found.size < 4; depth++) {
      const next: typeof now = [];
      for (const p of now) for (const s of STEPS_OF_I) {
        const q = s.run(p);
        stepGoals(q, s.code).forEach((g) => found.add(g));
        if (!seen.has(`${q.i},${q.n}`)) { seen.add(`${q.i},${q.n}`); next.push(q); }
      }
      now = next;
    }
    expect([...found].sort()).toEqual(["01", "20", "new", "old"]);
  });
});

describe("type mixer", () => {
  it("can reach every goal", () => {
    expect(mix("7", "2", "double").goals).toEqual(["late"]);
    expect(mix("7.0", "2", "int").goals).toEqual(["store"]);
    expect(mix("7", "2.0", "double").goals).toEqual(["keep"]);
    expect(mix("(double)7", "2", "double").goals).toEqual(["keep", "cast"]);
    expect(mix("8", "2", "double").goals).toEqual([]);
  });
});

describe("which operator goes first", () => {
  const ids = (n: Node): number[] => (n.k === "num" ? [] : n.k === "group" ? ids(n.a) : n.k === "minus" ? [n.id, ...ids(n.a)] : [...ids(n.a), n.id, ...ids(n.b)]);
  it("refuses an operator whose sides are not ready, and says why", () => {
    const sum = parse("100 + 50 / 2"), [plus, divided] = ids(sum);
    expect(choose(sum, plus)).toMatchObject({ ok: false, say: expect.stringContaining("/ binds more strongly") });
    const r = choose(sum, divided);
    expect(r).toMatchObject({ ok: true, say: "50 / 2 is 25." });
    expect(value(r.tree)).toBe(125);
    const chain = parse("100 - 30 - 20");
    expect(choose(chain, ids(chain)[1])).toMatchObject({ ok: false, say: expect.stringContaining("from left to right") });
    const group = parse("(100 + 50) / 2");
    expect(choose(group, ids(group)[1])).toMatchObject({ ok: false, say: expect.stringContaining("parentheses") });
  });
  it("allows more than one start where C leaves it open", () => {
    expect(ready(parse("2 * 50 + 3 * 20"))).toHaveLength(2);
    expect(ready(parse("280 / 50 * 50"))).toHaveLength(1);
  });
  it("reaches the result of C on every allowed way", () => {
    const walk = (n: Node, want: number): void => {
      if (n.k === "num") return expect(n.v).toBe(want);
      const now = ready(n);
      expect(now.length).toBeGreaterThan(0);
      for (const id of now) walk(choose(n, id).tree, want);
    };
    for (const s of SUMS) walk(parse(s), value(parse(s)));
  });
});

describe("mistakes of this module get their own explanation", () => {
  const cases: [string, string, string][] = [
    ["% with a double", 'double x = 7.5 % 2; printf("%f", x);', "modulo-needs-int"],
    ["two changes in one line", 'int i = 5; i = i++; printf("%d", i);', "changed-twice"],
    ["++ on a number", "5++;", "increment-needs-place"],
    ["the smallest int divided by -1", 'int a = -2147483647 - 1, b = -1; printf("%d", a / b);', "overflow"],
  ];
  for (const [name, body, mistake] of cases) it(name, async () => {
    const e = explainRun(await runner.run({ language: "c", code: main(body), stdin: "" }))[0];
    expect(e?.mistake).toBe(mistake);
    expect(e?.line).toBe(3);
  });
});
