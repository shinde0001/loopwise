import { expect, it } from "vitest";
import { GEN_LINES, groupRuns, ITER_ACTS, iterStep, ORDERS, pipeCode, pipeRun, STOPS, yieldStep, type IterState, type PipeSet, type YieldAct } from "@/components/lesson/pyigenerators";
import { runner } from "@/lib/runner";

const python = (code: string) => runner.run({ language: "python", stdin: "", code });

it("the iterator lab behaves like Python", async () => {
  const acts = [...ITER_ACTS, ...ITER_ACTS, "next(a)", "next(a)", "next(a)", "next(c)", "next(b)", "next(b)", "next(b)", "list(a)"] as const;
  let s: IterState = { a: 0, b: 0 };
  const mine = acts.map((act) => { const r = iterStep(s, act); s = r.state; return r.shows; });
  const real = await python(`stops = [${STOPS.map((x) => `"${x}"`)}]\na = iter(stops)\nb = iter(stops)\nc = a\n` + acts.map((act) => `try:\n    print(${act})\nexcept StopIteration:\n    print("StopIteration")\n`).join(""));
  expect(real.stdout).toBe(mine.join("\n") + "\n");
});

it("the generator lab prints what Python prints", async () => {
  const code: Record<YieldAct, string> = { make: "g = docks()", next: 'try:\n    print(next(g))\nexcept StopIteration:\n    print("StopIteration")', for: "for n in g:\n    print(n)" };
  const paths: YieldAct[][] = [["make", "next", "next", "next", "next"], ["make", "next", "for", "for", "next"], ["make", "for", "make", "next"]];
  for (const path of paths) {
    let at = 0;
    const mine = path.flatMap((act) => { const r = yieldStep(at, act); at = r.at; return r.prints; });
    const real = await python([...GEN_LINES, "", "", ...path.map((a) => code[a])].join("\n"));
    expect(real.stdout).toBe(mine.map((x) => x + "\n").join(""));
  }
}, 30_000);

it("the pipeline lab does the same work as Python", async () => {
  const all: PipeSet[] = [false, true].flatMap((lazy) => [10, 30, 50, 80].flatMap((limit) => [1, 2, 3].map((take) => ({ lazy, limit, take }))));
  const real = await python(all.map((s) => pipeCode(s) + '\nprint("|")').join("\n"));
  expect(real.stdout).toBe(all.map((s) => pipeRun(s).log.map((l) => l + "\n").join("") + "|\n").join(""));
}, 30_000);

it("the groups are those of itertools.groupby", async () => {
  const all = Object.values(ORDERS).flatMap((o) => [[...o], [...o].sort()]);
  const real = await python("from itertools import groupby\n" + all.map((o) => `for k, g in groupby([${o.map((x) => `"${x}"`)}]):\n    print(k, len(list(g)))\nprint("|")`).join("\n"));
  expect(real.stdout).toBe(all.map((o) => groupRuns(o).map(([k, n]) => `${k} ${n}\n`).join("") + "|\n").join(""));
});
