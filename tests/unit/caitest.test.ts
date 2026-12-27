import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { accuracyOf, alarmCounts, meanAndSpread, missNumbers, MODELS, PART_COUNTS, PICTURES, readPicture, roundLoss, SENSOR_X, SENSOR_Y, TRAIN_X, twoLosses } from "@/components/lesson/caitest";
import { runner } from "@/lib/runner";

const file = (f: string) => readFileSync(`content/c/ai/${f}`, "utf8");
async function c(code: string) {
  const r = await runner.run({ language: "c", code, stdin: "" });
  expect(r.status, r.stderr + r.diagnostics.map((d) => d.message).join()).toBe("ok");
  return r.stdout.trim().split("\n").map((l) => l.trim().split(/\s+/).map(Number));
}
/** A program of a lesson, with another main. So the labs are compared with the code that the student reads. */
const withMain = (f: string, main: string) => file(f).split("int main(void)")[0] + `int main(void) {\n${main}\nreturn 0;\n}\n`;

describe("accuracy", () => {
  it("gives the numbers of the lesson, and equals a count of 100 minutes in C", async () => {
    expect(accuracyOf({ faults: 2, found: 2, falseAlarms: 3 })).toEqual({ model: 97, lazy: 98 });
    const cases = [[2, 0, 0], [2, 2, 3], [10, 9, 20], [50, 0, 50], [1, 1, 1], [30, 25, 7]];
    const rows = await c(`#include <stdio.h>
int main(void) {
    int t[6][3] = {${cases.map((x) => `{${x}}`).join(", ")}};
    for (int k = 0; k < 6; k++) {
        int right = 0, zero = 0;
        for (int i = 0; i < 100; i++) {
            int y = i < t[k][0];
            int p = y ? i < t[k][1] : i - t[k][0] < t[k][2];
            right += p == y; zero += y == 0;
        }
        printf("%d %d\\n", right, zero > 100 - zero ? zero : 100 - zero);
    }
    return 0;
}`);
    cases.forEach(([faults, found, falseAlarms], i) => { const a = accuracyOf({ faults, found, falseAlarms }); expect([a.model, a.lazy]).toEqual(rows[i]); });
  });
});

describe("the threshold", () => {
  it("counts the same as the program of the lesson, at every position", async () => {
    const example = file("precision-and-recall/example.c");
    expect(example).toContain(`{${SENSOR_X.join(", ")}}`);
    expect(example).toContain(`{${SENSOR_Y.join(", ")}}`);
    const rows = await c(withMain("precision-and-recall/example.c", `float x[MINUTES] = {${SENSOR_X}}; int y[MINUTES] = {${SENSOR_Y}};
for (int t = 28; t <= 52; t++) { Counts k = test(x, y, MINUTES, t + 0.5f); printf("%d %d %d\\n", k.right_alarms, k.false_alarms, k.missed); }`));
    rows.forEach((r, i) => { const k = alarmCounts(28.5 + i); expect([k.right, k.falseAlarms, k.missed]).toEqual(r); });
    expect(rows).toHaveLength(25);
  });
});

describe("the confusion matrix", () => {
  it("reads the nine pictures as the reader of the lesson does", async () => {
    const cut = (s: string) => `{${s.match(/.{5}/g)!.map((r) => `"${r}"`).join(", ")}}`;
    const example = file("confusion-matrix/example.c");
    for (const m of [...MODELS, ...PICTURES.map((p) => p.rows)]) expect(example).toContain(cut(m));
    const rows = await c(withMain("confusion-matrix/example.c", `const char *nine[9][ROWS] = {${PICTURES.map((p) => cut(p.rows)).join(", ")}};
for (int i = 0; i < 9; i++) { int p = 0; for (int k = 1; k < KINDS; k++) if (different_pixels(nine[i], models[k]) < different_pixels(nine[i], models[p])) p = k; printf("%d\\n", p); }`));
    expect(PICTURES.map((p) => [readPicture(p.rows)])).toEqual(rows);
    // The last goal and its text: only the column 7 contains mistakes.
    expect(PICTURES.filter((p) => readPicture(p.rows) !== p.y).map((p) => [p.y, readPicture(p.rows)])).toEqual([[1, 2], [0, 2]]);
  });
});

describe("MAE and RMSE", () => {
  it("equal the C program", async () => {
    const cases = [[1, 1, 1, 1], [0, 0, 0, 4], [3, -3, 2, -2], [0, -1, 0, 3], [6, -6, 5, 1]];
    const rows = await c(`#include <math.h>
#include <stdio.h>
int main(void) {
    float m[5][4] = {${cases.map((x) => `{${x}}`).join(", ")}};
    for (int k = 0; k < 5; k++) {
        float s = 0, a = 0, q = 0;
        for (int i = 0; i < 4; i++) { s += m[k][i]; a += fabsf(m[k][i]); q += m[k][i] * m[k][i]; }
        printf("%.4f %.4f %.4f\\n", s / 4, a / 4, sqrtf(q / 4));
    }
    return 0;
}`);
    cases.forEach((x, i) => { const r = missNumbers(x); [r.mean, r.mae, r.rmse].forEach((v, j) => expect(v).toBeCloseTo(rows[i][j], 3)); });
  });
});

describe("overfitting", () => {
  it("both losses equal the program of the lesson, for every k", async () => {
    const rows = await c(withMain("overfitting/example.c", `for (int k = 1; k <= 12; k++) printf("%.5f %.5f\\n", loss(train_x, train_y, k), loss(valid_x, valid_y, k));`));
    rows.forEach(([t, v], i) => { const l = twoLosses(i + 1); expect(l.training).toBeCloseTo(t, 3); expect(l.validation).toBeCloseTo(v, 3); });
    expect(rows.map((r) => r[1]).indexOf(Math.min(...rows.map((r) => r[1])))).toBe(2);
  });
});

describe("cross-validation", () => {
  it("every round equals the C program, dealt and cut, for every number of parts", async () => {
    expect(TRAIN_X).toHaveLength(12);
    for (const parts of PART_COUNTS) {
      const code = withMain("cross-validation/demos/blocks.c", `for (int b = 0; b < 2; b++) for (int part = 0; part < PARTS; part++) printf("%.5f\\n", part_loss(3, part, b));`).replace("#define PARTS 4", `#define PARTS ${parts}`);
      const rows = (await c(code)).map((r) => r[0]);
      expect(rows).toHaveLength(parts * 2);
      rows.forEach((v, i) => expect(roundLoss(i % parts, parts, i >= parts), `${parts} parts, round ${i}`).toBeCloseTo(v, 3));
    }
  });
  it("has the mean and spread of the lesson, and a goal that can be reached", () => {
    const all = (parts: number, blocks: boolean) => meanAndSpread(Array.from({ length: parts }, (_, i) => roundLoss(i, parts, blocks)));
    expect(all(4, false).mean).toBeCloseTo(2.7, 2);
    expect(all(4, false).spread).toBeCloseTo(1.72, 2);
    expect(all(4, true).mean).toBeGreaterThan(5);
  });
});
