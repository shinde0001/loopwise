import { describe, expect, it } from "vitest";
import { attend, attendGoals, blockGoals, blockWeights, draw, drawChances, drawGoals, DRAW_SCORES, fitGoals, fixedGoals, fixedOf, LISTS, loopGoals, nextToken, OUT, planBytes, show, shrink, TOKEN_LISTS, TOKEN_WEIGHTS, tokenScores, type Word } from "@/components/lesson/caismall";
import { runner } from "@/lib/runner";

async function numbers(body: string, outside = "") {
  const r = await runner.run({ language: "c", code: `#include <math.h>\n#include <stdint.h>\n#include <stdio.h>\n${outside}\nint main(void) {\n${body}\nreturn 0;\n}`, stdin: "" });
  expect(r.status, r.stderr + JSON.stringify(r.diagnostics)).toBe("ok");
  return r.stdout.trim().split(/\s+/).map(Number);
}
const table = (t: readonly (readonly number[])[]) => `{${t.map((r) => `{${r.join(", ")}}`).join(", ")}}`;
const won = (g: (string | false)[]) => g.filter(Boolean);
const same = (mine: number[], real: number[], digits = 5) => {
  expect(mine).toHaveLength(real.length);
  mine.forEach((v, i) => expect(v).toBeCloseTo(real[i], digits));
};

describe("the memory plan", () => {
  it("counts the bytes as sizeof does", async () => {
    const plans = [8, 16, 32, 64].flatMap((hidden) => ([4, 1] as const).flatMap((bytes) => [5, 60, 1440].map((minutes) => ({ hidden, bytes, minutes }))));
    const real = await numbers(plans.map(({ hidden: h, bytes, minutes: m }) => {
      const t = bytes === 4 ? "float" : "int8_t";
      return `{ struct { ${t} a[${h}][25]; ${t} b[3][${h}]; ${t} c[${h}]; ${t} d[3]; } w; struct { float x[25], h[${h}], o[3], ring[${m}]; } r; printf("%zu %zu\\n", sizeof w, sizeof r); }`;
    }).join("\n"));
    same(plans.flatMap((p) => { const b = planBytes(p); return [b.fixed, b.working]; }), real);
  });
  it("matches the lesson, and every goal can be reached", () => {
    expect(planBytes({ hidden: 8, bytes: 4, minutes: 5 })).toMatchObject({ numbers: 235, fixed: 940 });
    expect(won(fitGoals({ hidden: 16, bytes: 4, minutes: 5 }))).toEqual(["float"]);
    expect(won(fitGoals({ hidden: 32, bytes: 1, minutes: 5 }))).toEqual(["small"]);
    expect(won(fitGoals({ hidden: 64, bytes: 1, minutes: 60 }))).toEqual(["small", "full"]);
    expect(won(fitGoals({ hidden: 8, bytes: 1, minutes: 1440 }))).toEqual(["day"]);
  });
});

describe("fixed point", () => {
  it("stores and reads back as C does", async () => {
    const cases = [2, 4, 8, 10, 12].flatMap((bits) => [-400, -225, -3, 0, 3, 12, 15, 304, 400].map((t) => [t, bits] as const));
    const real = await numbers(`int c[][2] = ${table(cases)}; for (int i = 0; i < ${cases.length}; i++) { double v = c[i][0] / 10.0; int one = 1 << c[i][1]; long s = lround(v * one); printf("%ld %.8f %d\\n", s, (double)s / one, s <= INT16_MAX && s >= INT16_MIN); }`);
    same(cases.flatMap(([t, bits]) => { const f = fixedOf(t / 10, bits); return [f.stored, f.back, Number(f.fits)]; }), real, 6);
  });
  it("every goal can be reached", () => {
    expect(won(fixedGoals(1.5, 8))).toEqual(["exact"]);
    expect(won(fixedGoals(30.4, 8))).toEqual(["close"]);
    expect(won(fixedGoals(30.4, 12))).toEqual(["full"]);
    expect(won(fixedGoals(0.3, 2))).toEqual(["coarse"]);
    expect(won(fixedGoals(0, 8))).toEqual([]);
  });
});

describe("attention", () => {
  it("equals a C program for all nine texts", async () => {
    const all: Word[] = ["the", "river", "savings", "bank"];
    const texts = [0, 1, 2].flatMap((a) => [0, 1, 2].map((b) => [a, b, 3]));
    const real = await numbers(`int t[9][3] = ${table(texts)};
for (int n = 0; n < 9; n++) {
  double s[3], total = 0, mix[2] = {0, 0}, c[3], sum = 0;
  for (int i = 0; i < 3; i++) { s[i] = exp(l[3][0] * l[t[n][i]][0] + l[3][1] * l[t[n][i]][1]); total += s[i]; }
  for (int i = 0; i < 3; i++) { printf("%.8f ", s[i] / total); mix[0] += s[i] / total * l[t[n][i]][0]; mix[1] += s[i] / total * l[t[n][i]][1]; }
  for (int j = 0; j < 3; j++) { c[j] = exp(mix[0] * o[j][0] + mix[1] * o[j][1]); sum += c[j]; }
  printf("%.8f %.8f %.8f %.8f %.8f\\n", mix[0], mix[1], c[0] / sum, c[1] / sum, c[2] / sum);
}`, `static const double l[4][2] = ${table(all.map((w) => LISTS[w]))};\nstatic const double o[3][2] = ${table(OUT)};`);
    same(texts.flatMap((t) => { const r = attend(t.map((i) => all[i])); return [...r.shares, ...r.mix, ...r.chances]; }), real);
  });
  it("shows the numbers of the lesson, and every goal can be reached", () => {
    const r = attend(["the", "river", "bank"]);
    expect([...r.shares, ...r.mix, ...r.chances].map((x) => show(x))).toEqual(["0.06", "0.47", "0.47", "1.40", "0.47", "0.70", "0.11", "0.19"]);
    expect(won(attendGoals("the", "river"))).toEqual(["water"]);
    expect(won(attendGoals("savings", "the"))).toEqual(["money"]);
    expect(won(attendGoals("river", "savings"))).toEqual(["even"]);
    expect(won(attendGoals("the", "the"))).toEqual(["alone"]);
  });
});

describe("drawing with a temperature", () => {
  it("draws the same words as a C program", async () => {
    const temps = [0.1, 0.5, 1, 2, 10];
    const real = await numbers(`double temps[5] = {${temps.join(", ")}}, scores[3] = {${DRAW_SCORES.join(", ")}};
for (int t = 0; t < 5; t++) {
  double c[3], total = 0; int counts[3] = {0};
  for (int i = 0; i < 3; i++) { c[i] = exp(scores[i] / temps[t]); total += c[i]; }
  unsigned seed = 1;
  for (int n = 0; n < 60; n++) {
    seed = seed * 1103515245u + 12345u;
    double r = ((seed >> 16) & 0x7fff) / 32768.0, sum = c[0] / total; int at = 0;
    while (at < 2 && r >= sum) { at++; sum += c[at] / total; }
    counts[at]++;
  }
  printf("%.8f %.8f %.8f %d %d %d\\n", c[0] / total, c[1] / total, c[2] / total, counts[0], counts[1], counts[2]);
}`);
    same(temps.flatMap((t) => [...drawChances(t), ...draw(1, t, 60).counts]), real);
  });
  it("every goal can be reached within a few draws", () => {
    const seen = new Set<unknown>();
    for (const t of [0.1, 1, 10]) { let seed = 1; for (let i = 0; i < 6; i++) { const r = draw(seed, t, 20); seed = r.seed; won(drawGoals(t, r.counts)).forEach((g) => seen.add(g)); } }
    expect([...seen].sort()).toEqual(["all", "one", "same"]);
  });
});

describe("shrinking weights", () => {
  it("equals a C program, with one scale and with blocks", async () => {
    const cases = [0.4, 1.4, 2.8].flatMap((big) => [4, 8].flatMap((bits) => [4, 8].map((block) => [big, bits, block] as const)));
    const real = await numbers(cases.map(([big, bits, block]) => `{ double w[8] = {${blockWeights(big).join(", ")}};
for (int f = 0; f < 8; f += ${block}) { double m = 0; for (int i = f; i < f + ${block}; i++) { m = fmax(m, fabs(w[i])); }
double s = m / ${2 ** (bits - 1) - 1}; for (int i = f; i < f + ${block}; i++) { printf("%d %.8f\\n", (int)round(w[i] / s), round(w[i] / s) * s); } } }`).join("\n"));
    same(cases.flatMap(([big, bits, block]) => shrink(blockWeights(big), bits, block).flatMap((r) => [r.stored, r.back])), real);
  });
  it("every goal can be reached", () => {
    expect(won(blockGoals(2.8, 4, 8))).toEqual(["lost"]);
    expect(won(blockGoals(2.8, 4, 4))).toEqual(["saved"]);
    expect(won(blockGoals(2.8, 8, 8))).toEqual(["eight"]);
    expect(won(blockGoals(0.4, 4, 8))).toEqual([]);
  });
});

describe("the token loop", () => {
  it("equals a C program with 8, 4 and 2 bits", async () => {
    const real = await numbers(`int large[3] = {127, 7, 1};
for (int b = 0; b < 3; b++) { double s = 1.27 / large[b];
  for (int t = 0; t < 5; t++) { int best = 0; double top = -1000;
    for (int j = 0; j < 5; j++) { double sum = 0; for (int k = 0; k < 3; k++) { sum += round(w[j][k] / s) * l[t][k]; }
      printf("%.8f ", sum * s); if (sum * s > top) { top = sum * s; best = j; } }
    printf("%d\\n", best); } }`, `static const double w[5][3] = ${table(TOKEN_WEIGHTS)};\nstatic const double l[5][3] = ${table(TOKEN_LISTS)};`);
    same([8, 4, 2].flatMap((bits) => [0, 1, 2, 3, 4].flatMap((t) => [...tokenScores(t, bits), nextToken(t, bits)])), real);
  });
  it("writes the sentence of the lesson with every size", () => {
    for (const bits of [8, 4, 2]) {
      const text = [0];
      while (text.length < 9 && text[text.length - 1] !== 4) text.push(nextToken(text[text.length - 1], bits));
      expect(text).toEqual([0, 1, 2, 3, 4]);
      expect(won(loopGoals(text, bits))).toEqual(bits === 2 ? ["end", "two"] : ["end"]);
    }
    expect(won(loopGoals([2, 3, 4], 8))).toEqual(["other"]);
  });
});
