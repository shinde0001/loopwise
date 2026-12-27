import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { byNumber, byOneHot, cleanGoals, cleanMean, codeGoals, collect, collectGoals, Generator, ink, KINDS, leakGoals, leakRun, likeness, READINGS, rowGoals, scaleGoals, SHAPES, shuffled, SOURCES, splitGoals, splitSlips, toX, worst, type Split } from "@/components/lesson/caidata";
import { runner } from "@/lib/runner";

const lesson = (id: string, file: string) => readFileSync(`content/c/ai/${id}/${file}`, "utf8");
async function run(code: string, stdin = "") {
  const r = await runner.run({ language: "c", code, stdin });
  expect(r.status, r.stderr + JSON.stringify(r.diagnostics)).toBe("ok");
  return r.stdout;
}
const numbers = async (body: string) => (await run(`#include <math.h>\n#include <stdio.h>\nint main(void) {\n${body}\nreturn 0;\n}`)).trim().split(/\s+/).map(Number);
const all = (n: number) => Array.from({ length: 2 ** n }, (_, i) => Array.from({ length: n }, (_, k) => !!((i >> k) & 1)));
const reachable = (lists: (string | false)[][]) => [...new Set(lists.flat().filter(Boolean))].sort();

describe("collecting", () => {
  it("adds up as C does, and every goal can be reached", async () => {
    const real = await numbers(`int s[5][3] = {${SOURCES.map((s) => `{${s.slips}}`)}}, place[5] = {${SOURCES.map((s) => s.place)}};
      for (int on = 0; on < 32; on++) { int t[9] = {0}, total = 0, small = 1 << 30; for (int i = 0; i < 5; i++) if (on >> i & 1) for (int d = 0; d < 3; d++) t[d * 3 + place[i]] += s[i][d];
      for (int c = 0; c < 9; c++) { total += t[c]; if (t[c] < small) small = t[c]; } printf("%d %d\\n", total, small); }`);
    expect(all(5).flatMap((on) => { const c = collect(on); return [c.total, c.smallest]; })).toEqual(real);
    expect(reachable(all(5).map(collectGoals))).toEqual(["full", "gap", "lean"]);
  });
});

describe("cleaning", () => {
  it("has the mean of C for every decision", async () => {
    const real = await numbers(`float d[6] = {${READINGS.map((r) => r.degrees)}}; for (int k = 1; k < 64; k++) { float s = 0; int n = 0; for (int i = 0; i < 6; i++) if (k >> i & 1) { s += d[i]; n++; } printf("%.3f\\n", s / n); }`);
    all(6).slice(1).forEach((k, i) => expect(cleanMean(k).mean).toBeCloseTo(real[i], 2));
    expect(cleanMean([true, false, true, false, false, true]).mean).toBe(44);
    expect(reachable(all(6).map(cleanGoals))).toEqual(["calm", "code", "honest"]);
  });
});

describe("a picture as a row", () => {
  it("equals the exercise solution", async () => {
    for (const [i, shape] of SHAPES.entries()) {
      const out = await run(lesson("features-and-labels", "exercises/picture-to-row.solution.c"), `${shape.match(/.{5}/g)!.join("\n")}\n${[0, 1, 7][i]}\n`);
      expect(out.split("\n")[0]).toBe(`x ${toX(shape).join(" ")}`);
    }
    expect(SHAPES.map((s) => ink(toX(s)))).toEqual([12, 8, 9]);
    expect(rowGoals(toX(".".repeat(13) + "#" + ".".repeat(11)))).toContain("thirteen");
    expect(rowGoals(toX(".".repeat(10) + "#####" + ".".repeat(10)))).toContain("row");
    expect(rowGoals(toX(SHAPES[0]))).not.toContain("same");
  });
});

describe("categories", () => {
  it("predicts as a neuron in C", async () => {
    const real = await numbers(`for (int i = 0; i < 3; i++) printf("%.3f %.3f\\n", 0.5f * (i + 1) + 2.75f, 5.0f * (i == 0) + 2.0f * (i == 1) + 6.0f * (i == 2));`);
    expect(KINDS.flatMap((_, i) => [byNumber(0.5, 2.75)[i], byOneHot([5, 2, 6])[i]])).toEqual(real);
    expect(worst(byNumber(0.5, 2.75))).toBe(1.75);
    const steps = Array.from({ length: 33 }, (_, i) => -6 + i / 2);
    const best = Math.min(...steps.flatMap((w) => steps.map((b) => worst(byNumber(w, b)))));
    expect(best).toBe(2);
    expect(codeGoals(true, byOneHot([5, 2, 6]))).toContain("hot");
  });
});

describe("scaling", () => {
  it("has the distances of the lesson program", async () => {
    const raw = likeness([31, 2100], false), scaled = likeness([31, 2100], true);
    expect(await run(lesson("scaling", "demos/similar.c"))).toBe(`not scaled: to a ${raw.a.toFixed(0)}, to b ${raw.b.toFixed(0)}\nscaled:     to a ${scaled.a.toFixed(2)}, to b ${scaled.b.toFixed(2)}\n`);
    expect([raw.like, scaled.like]).toEqual(["B", "A"]);
    expect(scaleGoals([31, 2100], false)).toContain("wrong");
    expect(scaleGoals([31, 2100], true)).toContain("right");
    expect(scaleGoals([50, 2100], true)).toContain("hot");
  });
});

describe("splitting", () => {
  it("shuffles exactly as the C program, for many seeds", async () => {
    const code = lesson("train-validation-test", "exercises/shuffle-the-slips.solution.c");
    for (const [n, seed] of [[10, 1], [10, 2], [10, 17], [20, 1], [100, 9]]) expect(shuffled(n, new Generator(seed)).join(" ")).toBe((await run(code, `${n} ${seed}`)).trim());
  });
  it("shows the parts of the lesson, and every goal can be reached", async () => {
    const parts = splitSlips({ shuffle: true, seed: 1, train: 6, validation: 2 });
    expect((await run(lesson("train-validation-test", "example.c"))).match(/slip \d/g)!.map((s) => Number(s[5]))).toEqual(parts.flat());
    const goals = [true, false].flatMap((shuffle) => Array.from({ length: 20 }, (_, i) => i + 1).flatMap((seed) => [4, 5, 6, 7, 8].flatMap((train) => Array.from({ length: 9 - train }, (_, v) => splitGoals({ shuffle, seed, train, validation: v + 1 } satisfies Split)))));
    expect(reachable(goals)).toEqual(["all", "fair", "sorted"]);
  });
});

describe("leakage", () => {
  /** The example of the lesson, with two changes: a box number, and slips of new customers after the shuffle. */
  const code = lesson("data-leakage", "example.c")
    .replace("int smallest = INPUTS + 1,", "int smallest = 1000,")
    .replace("const int *is_test, const int *x)", "const int *is_test, const int *x, int box)")
    .replace("int difference = 0;", "int difference = use_box * 10 * abs(all[r].slip % 3 + 1 - box);")
    .replace("all[r].x) == all[r].label", "all[r].x, all[r].slip % 3 + 1) == all[r].label")
    .replace("static unsigned seed", "static int use_box;\nstatic unsigned seed")
    .replace("#include <stdio.h>", "#include <stdio.h>\n#include <stdlib.h>")
    .replace(/ {4}printf\("records[\s\S]*$/, `    int fresh[40][INPUTS];
    for (int s = 0; s < 40; s++) for (int i = 0; i < INPUTS; i++) { fresh[s][i] = shapes[s % 3][i] == '#'; if (random_below(100) < 30) fresh[s][i] = !fresh[s][i]; }
    for (int way = 0; way < 4; way++) {
        const int *part = way & 1 ? mixed : by_slip;
        use_box = way >> 1;
        int use = 0;
        for (int s = 0; s < 40; s++) use += nearest_label(all, part, fresh[s], 0) == digits[s % 3];
        printf("%d %d\\n", count_right(all, part), use);
    }
    return 0;
}
`);
  it("counts as the C program, and as the lesson says", async () => {
    const real = (await run(code)).trim().split(/\s+/).map(Number);
    const mine = [[false, false], [true, false], [false, true], [true, true]].map(([t, b]) => leakRun(t, b));
    console.log(JSON.stringify(mine));
    expect(mine.flatMap((r) => [r.test, r.use])).toEqual(real);
    expect(mine[0].test).toBe(25);
    expect(mine[1].test).toBe(34);
    expect(mine[2].test).toBe(40);
    expect(leakGoals(false, false)).toContain("closed");
  });
});
