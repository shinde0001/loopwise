import { describe, expect, it } from "vitest";
import { BALL_RATES, BATCH_RATE, ballGoals, ballStep, batchWalk, knobGoals, lineGoals, LINE_X, LINE_Y, lossOf, misses, show, slopes, stepLine } from "@/components/lesson/caitrain";
import { runner } from "@/lib/runner";

const HEAD = `#include <stdio.h>
static const float x[4] = {${LINE_X.join(", ")}};
static const float y[4] = {${LINE_Y.join(", ")}};
static float loss_of(float weight, float bias) {
    float sum = 0.0f;
    for (int i = 0; i < 4; i++) { float miss = weight * x[i] + bias - y[i]; sum += miss * miss; }
    return sum / 4;
}
static void step(float *weight, float *bias, float rate, int from, int size) {
    float sw = 0.0f, sb = 0.0f;
    for (int i = from; i < from + size; i++) { float miss = *weight * x[i] + *bias - y[i]; sw += 2 * miss * x[i]; sb += 2 * miss; }
    *weight -= rate * sw / size; *bias -= rate * sb / size;
}
`;
async function c(main: string) {
  const r = await runner.run({ language: "c", code: `${HEAD}int main(void) {\n${main}\nreturn 0;\n}\n`, stdin: "" });
  expect(r.status, r.stderr).toBe("ok");
  return r.stdout.trim().split("\n").map((l) => l.split(" ").map(Number));
}
const close = (got: number[], want: number[]) => want.forEach((w, i) => expect(Math.abs(got[i] - w)).toBeLessThan(1e-3 * Math.max(1, Math.abs(w))));

describe("the line", () => {
  it("has the loss that C calculates, for every place of the sliders", async () => {
    const rows = await c(`for (int w = 0; w <= 16; w++) for (int b = 0; b <= 16; b++) printf("%.6f\\n", loss_of(w * 0.25f, b * 0.5f));`);
    let n = 0;
    for (let w = 0; w <= 16; w++) for (let b = 0; b <= 16; b++) close(rows[n++], [lossOf({ weight: w / 4, bias: b / 2 })]);
  });
  it("takes the same steps as C", async () => {
    const rows = await c(`float w = 0, b = 0; for (int s = 0; s < 10; s++) { step(&w, &b, 0.05f, 0, 4); printf("%.6f %.6f %.6f\\n", w, b, loss_of(w, b)); }`);
    let l = { weight: 0, bias: 0 };
    for (const r of rows) { l = stepLine(l, 0.05); close(r, [l.weight, l.bias, lossOf(l)]); }
    expect(slopes({ weight: 0, bias: 0 })).toEqual({ weight: -35, bias: -12 });
    expect(misses({ weight: 0, bias: 0 })).toEqual([-3, -5, -7, -9]);
  });
  it("reaches every goal, and only where it should", () => {
    expect(lineGoals({ weight: 2, bias: 1 })).toEqual(["all"]);
    expect(lineGoals({ weight: 2, bias: 0.5 })).toEqual(["same", "close"]);
    expect(lineGoals({ weight: 0, bias: 6 })).toEqual(["cross", "cancel"]);
    expect(lineGoals({ weight: 0, bias: 0 })).toEqual([]);
    expect(knobGoals({ weight: 2, bias: 1 }, [])).toEqual(["one", "both"]);
    expect(knobGoals({ weight: 1, bias: 4 }, ["2 1"])).toEqual(["one", "other"]);
    expect(knobGoals({ weight: 2, bias: 1 }, ["2 1"])).toEqual(["one", "both"]);
    expect(show(-0.001)).toBe("0.00");
  });
});

describe("the ball", () => {
  const walk = (rate: number, steps: number, start = 0) => { const p = [start]; for (let i = 0; i < steps; i++) p.push(ballStep(p[i], rate)); return p; };
  it("walks as in C, with every rate", async () => {
    const rows = await c(`float rates[] = {${BALL_RATES.map((r) => `${r}f`).join(", ")}}; for (int r = 0; r < ${BALL_RATES.length}; r++) { float w = 0; for (int s = 0; s < 12; s++) { float b = 1; step(&w, &b, rates[r], 0, 4); printf("%.6f %.6f\\n", w, loss_of(w, 1)); } }`);
    let n = 0;
    for (const rate of BALL_RATES) for (const w of walk(rate, 12).slice(1)) close(rows[n++], [w, lossOf({ weight: w, bias: 1 })]);
  });
  it("reaches the goals with the right rates", () => {
    expect(ballGoals(walk(0.005, 10), 0.005)).toContain("slow");
    expect(ballGoals(walk(0.06, 3), 0.06)).toEqual(expect.arrayContaining(["fast", "valley"]));
    expect(ballGoals(walk(0.06, 3), 0.06)).not.toContain("bounce");
    expect(ballGoals(walk(0.1, 8), 0.1)).toContain("bounce");
    expect(ballGoals(walk(0.14, 1), 0.14)).toContain("grow");
    expect(ballGoals(walk(0.02, 3), 0.02)).toEqual(["fall"]);
    expect(ballGoals(walk(0.02, 12, 4), 0.02)).toEqual(expect.arrayContaining(["right", "valley"]));
  });
});

describe("batches", () => {
  it("one epoch and three epochs are the same as in C", async () => {
    const rows = await c(`for (int size = 1; size <= 4; size *= 2) { float w = 0, b = 0; for (int e = 0; e < 3; e++) { for (int f = 0; f < 4; f += size) step(&w, &b, ${BATCH_RATE}f, f, size); printf("%.6f %.6f %.6f\\n", w, b, loss_of(w, b)); } }`);
    let n = 0;
    for (const size of [1, 2, 4]) for (let e = 1; e <= 3; e++) { const l = batchWalk(size, (e * 4) / size); close(rows[n++], [l.weight, l.bias, lossOf(l)]); }
  });
});
