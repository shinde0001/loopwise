import { describe, expect, it } from "vitest";
import { atDesk, DESK, DESK_MOVES, DOES, moment, NAMES, readDown, ROOMS, route, TRIPS, tower, towerCode, callResult, USES, type Announced, type Does, type Place } from "@/components/lesson/functions";
import { explainRun } from "@/lib/diagnostics/explain";
import { runner } from "@/lib/runner";

const run = (code: string) => runner.run({ language: "c", stdin: "", code: `#include <stdio.h>\n${code}` });

it("every trip visits the same lines as the real program", async () => {
  for (const t of TRIPS) {
    const real = await runner.trace({ language: "c", stdin: "", code: `#include <stdio.h>\n${t.code}` });
    const lines = t.code.split("\n");
    expect(route(t).path.map((p) => p.line)).toEqual(real.steps.map((s) => s.line - 1).filter((l) => lines[l - 1] !== "}"));
    expect(route(t).out).toBe(real.stdout);
  }
}, 30_000);

it("returned or printed: every combination does what the part says", async () => {
  await Promise.all((Object.keys(DOES) as Does[]).flatMap((d) => USES.map(async (u, i) => {
    const r = await run(`${DOES[d].code}\nint main(void) {\n${u.code}\nreturn 0;\n}`), mine = callResult(d, i);
    expect(r.status).toBe(mine.built ? "ok" : "compile_error");
    expect(r.stdout).toBe(mine.screen);
  })));
}, 60_000);

it("reads a program like our compiler", async () => {
  for (const promise of ["none", "right", "wrong"] as Announced[]) for (const place of ["above", "below", "missing"] as Place[]) {
    const { lines, result } = readDown(promise, place);
    const r = await runner.run({ language: "c", stdin: "", code: lines.map((l) => l.code).join("\n") });
    const at = (kind: string) => lines.findIndex((l) => l.kind === kind) + 1;
    expect(r.status).toBe(result === "runs" ? "ok" : "compile_error");
    if (result === "runs") expect(r.stdout).toBe("2.5\n");
    const errors = r.diagnostics.filter((d) => d.severity === "error");
    if (result === "compiler") expect(errors[0].line).toBe(at("stop"));
    if (result === "linker") expect(errors[0].message).toContain("undefined reference");
    if (at("guess")) expect(r.diagnostics.find((d) => d.severity === "warning")?.line).toBe(at("guess"));
  }
}, 60_000);

it("knows which names are in reach after every line", async () => {
  const lines = ROOMS.split("\n");
  for (let n = 1; n <= lines.length; n++) {
    const m = moment(n);
    if (!m || n === 10) continue;
    for (const name of new Set(NAMES.map((x) => x.name))) {
      const r = await run([...lines.slice(0, n), `if (${name}) { }`, ...lines.slice(n)].join("\n"));
      expect(r.status === "ok", `${name} after line ${n}`).toBe(NAMES.some((x, i) => x.name === name && m[i] === "reach"));
    }
  }
}, 90_000);

describe("a desk with copies", () => {
  it("never lets a function reach left and right", async () => {
    let d = atDesk(DESK, "swap(left, right);");
    for (const m of DESK_MOVES.swap) d = atDesk(d, m);
    const r = await run('void swap(int a, int b) {\nint spare = a;\na = b;\nb = spare;\nprintf("%d %d ", a, b);\n}\nint main(void) {\nint left = 10;\nint right = 99;\nswap(left, right);\nprintf("%d %d", left, right);\nreturn 0;\n}');
    expect(r.stdout).toBe(`${d.a} ${d.b} ${d.left} ${d.right}`);
  });
  it("changes left only by the returned value", () => {
    expect(atDesk(atDesk(DESK, "left = larger(left, right);"), "return b;")).toMatchObject({ left: 99, right: 99, inside: null });
  });
});

it("the tower prints what the real recursion prints", async () => {
  for (const n of [1, 3, 5]) for (const [before, after] of [[true, false], [false, true], [true, true]]) {
    const s = { n, before, after, base: true };
    expect((await run(towerCode(s))).stdout).toBe(tower(s).at(-1)!.out);
    expect(Math.max(...tower(s).map((x) => x.frames.length))).toBe(n + 1);
  }
  expect(tower({ n: 3, before: true, after: false, base: false }).at(-1)!.full).toBe(true);
  const endless = await run(towerCode({ n: 3, before: false, after: true, base: false }));
  expect(explainRun(endless)[0].mistake).toBe("endless-recursion");
}, 60_000);

it("explains the usual mistakes with functions", async () => {
  const main = (call: string) => `int main(void) {\n${call}\nreturn 0;\n}`;
  const cases: [string, string][] = [
    [`int f(int n) {\nreturn n;\n}\n${main('printf("%d", f(1, 2));')}`, "argument-count"],
    [`void f(int n) {\nprintf("%d", n);\n}\n${main("int x = f(1);")}`, "void-as-value"],
    [`void f(void) {\nreturn 5;\n}\n${main("f();")}`, "return-mismatch"],
    [`void f(void);\n{\n}\n${main("f();")}`, "header-semicolon"],
    [`void f(void)\n\n${main("f();")}`, "prototype-semicolon"],
    [`int f(int n);\n${main("f(1);")}\ndouble f(double n) {\nreturn n;\n}`, "conflicting-types"],
    [`int f(int n) {\nreturn n;\n}\n${main('int x = 1;\nprintf("%d", f(int x));')}`, "type-in-call"],
    [`void f(void) {\n}\n${main("f;")}`, "no-effect"],
    [`int f(int n) {\nint n = 1;\nreturn n;\n}\n${main("f(1);")}`, "declared-twice"],
  ];
  for (const [code, mistake] of cases) expect(explainRun(await run(code))[0]?.mistake, code).toBe(mistake);
}, 60_000);
