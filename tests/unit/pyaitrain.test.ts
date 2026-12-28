import { describe, expect, it } from "vitest";
import { BALL_RATES, BATCH_RATE, ballGoals, ballStep, batchWalk, epochLosses, knobGoals, lineGoals, lossOf, misses, show, slopes, stepLine } from "@/components/lesson/pyaitrain";
import { runner } from "@/lib/runner";

const HEAD = `x = [1, 2, 3, 4]
y = [3, 5, 7, 9]


def loss_of(weight, bias):
    total = 0
    for i in range(4):
        miss = weight * x[i] + bias - y[i]
        total += miss * miss
    return total / 4


def step(weight, bias, rate, start, size):
    sw = 0
    sb = 0
    for i in range(start, start + size):
        miss = weight * x[i] + bias - y[i]
        sw += 2 * miss * x[i] / size
        sb += 2 * miss / size
    return weight - rate * sw, bias - rate * sb
`;
async function py(main: string) {
  const r = await runner.run({ language: "python", code: `${HEAD}\n\n${main}\n`, stdin: "" });
  expect(r.stderr).toBe("");
  return r.stdout.trim().split("\n").map((l) => l.split(" ").map(Number));
}
const close = (got: number[], want: number[]) => want.forEach((w, i) => expect(Math.abs(got[i] - w)).toBeLessThan(1e-6 * Math.max(1, Math.abs(w))));

describe("the line", () => {
  it("has the loss that Python calculates, for every place of the sliders", async () => {
    const rows = await py(`for w in range(17):\n    for b in range(17):\n        print(loss_of(w * 0.25, b * 0.5))`);
    let n = 0;
    for (let w = 0; w <= 16; w++) for (let b = 0; b <= 16; b++) close(rows[n++], [lossOf({ weight: w / 4, bias: b / 2 })]);
  });
  it("takes the same steps as Python, and has the numbers of the lessons", async () => {
    const rows = await py(`w = 0\nb = 0\nfor s in range(10):\n    w, b = step(w, b, 0.05, 0, 4)\n    print(w, b, loss_of(w, b))`);
    let l = { weight: 0, bias: 0 };
    for (const r of rows) { l = stepLine(l, 0.05); close(r, [l.weight, l.bias, lossOf(l)]); }
    expect(slopes({ weight: 0, bias: 0 })).toEqual({ weight: -35, bias: -12 });
    expect(misses({ weight: 0, bias: 0 })).toEqual([-3, -5, -7, -9]);
    expect(lossOf({ weight: 0, bias: 0 })).toBe(41);
    const first = stepLine({ weight: 0, bias: 0 }, 0.05);
    expect([show(first.weight), show(first.bias), show(lossOf(first))]).toEqual(["1.75", "0.60", "1.13"]);
  });
  it("reaches every goal, and only where it should", () => {
    expect(lineGoals({ weight: 2, bias: 1 })).toEqual(["all"]);
    expect(lineGoals({ weight: 2, bias: 0.5 })).toEqual(["same", "close"]);
    expect(lineGoals({ weight: 0, bias: 6 })).toEqual(["cross", "cancel"]);
    expect(lineGoals({ weight: 0, bias: 0 })).toEqual([]);
    expect(knobGoals({ weight: 2, bias: 1 }, [])).toEqual(["one", "both"]);
    expect(knobGoals({ weight: 1, bias: 4 }, ["2 1"])).toEqual(["one", "other"]);
    expect(show(-0.001)).toBe("0.00");
  });
});

describe("the ball", () => {
  const walk = (rate: number, steps: number, start = 0) => { const p = [start]; for (let i = 0; i < steps; i++) p.push(ballStep(p[i], rate)); return p; };
  it("walks as in Python, with every rate", async () => {
    const rows = await py(`for rate in [${BALL_RATES.join(", ")}]:\n    w = 0\n    for s in range(12):\n        w, b = step(w, 1, rate, 0, 4)\n        print(w, loss_of(w, 1))`);
    let n = 0;
    for (const rate of BALL_RATES) for (const w of walk(rate, 12).slice(1)) close(rows[n++], [w, lossOf({ weight: w, bias: 1 })]);
  });
  it("reaches the goals with the right rates", () => {
    expect(ballGoals(walk(0.005, 10), 0.005)).toContain("slow");
    expect(ballGoals(walk(0.06, 3), 0.06)).toEqual(expect.arrayContaining(["fast", "valley"]));
    expect(ballGoals(walk(0.1, 8), 0.1)).toContain("bounce");
    expect(ballGoals(walk(0.14, 1), 0.14)).toContain("grow");
    expect(ballGoals(walk(0.02, 3), 0.02)).toEqual(["fall"]);
  });
});

describe("batches", () => {
  it("epochs of every batch size are the same as in Python", async () => {
    const rows = await py(`for size in [1, 2, 4]:\n    w = 0\n    b = 0\n    for e in range(3):\n        for start in range(0, 4, size):\n            w, b = step(w, b, ${BATCH_RATE}, start, size)\n        print(w, b, loss_of(w, b))`);
    let n = 0;
    for (const size of [1, 2, 4]) for (let e = 1; e <= 3; e++) { const l = batchWalk(size, (e * 4) / size); close(rows[n++], [l.weight, l.bias, lossOf(l)]); }
    expect(epochLosses(2, 3)).toHaveLength(3);
    close([epochLosses(4, 3)[2]], [rows[8][2]]);
  });
});
