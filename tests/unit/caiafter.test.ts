import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { alarmWeek, APP_FILES, APP_REQUESTS, BAR_CHOICES, DRIFT_CASES, driftVerdict, fitLine, groupResult, lineLoss, outputs, pixels, runApp, SAVE_DIGITS, savedModel, SHAPES, showLoss, together, trainReader, TUNE_CHECK, TUNE_EPOCHS, TUNE_RATES, TUNE_TEST, type Damage, type FileState } from "@/components/lesson/caiafter";
import { runner } from "@/lib/runner";

const source = (f: string) => readFileSync(`content/c/ai/${f}.c`, "utf8");
async function run(code: string) {
  const r = await runner.run({ language: "c", code, stdin: "" });
  expect([r.status, r.stderr]).toEqual(["ok", ""]);
  return r.stdout;
}
/** Replaces text that must be there exactly once. */
function put(code: string, find: string, by: string) {
  expect(code.split(find).length).toBe(2);
  return code.replace(find, () => by);
}

describe("the tuning lab", () => {
  it("shows the losses of the C program of the lesson", async () => {
    let c = put(source("tuning-settings/example"), "const int epochs[] = {20, 200};", `const int epochs[] = {${TUNE_EPOCHS.join(", ")}};`);
    c = put(c, 'printf("rate %.3f, %3d epochs: validation loss ", rates[r], epochs[e]);', "");
    const want: string[] = [];
    let best = { v: Infinity, test: 0 };
    for (const r of TUNE_RATES) for (const e of TUNE_EPOCHS) {
      const m = fitLine(r, e);
      const v = lineLoss(m, TUNE_CHECK);
      want.push(showLoss(v));
      if (v < best.v) best = { v, test: lineLoss(m, TUNE_TEST) };
    }
    const out = (await run(c)).trim().split("\n");
    expect(out.slice(0, want.length)).toEqual(want);
    expect(out.at(-1)).toBe(`test loss, once: ${best.test.toFixed(3)}`);
    // Each goal can be reached.
    expect(want).toContain("too large");
    expect(want.some((x) => Number(x) > 1)).toBe(true);
    expect(best.v).toBeLessThan(0.005);
  }, 60_000);
});

describe("the saving lab", () => {
  it("writes the file and gives the predictions of a C program", async () => {
    for (const digits of SAVE_DIGITS) for (const scaling of [true, false]) {
      const s = savedModel({ digits, scaling, damage: "none" });
      const c = `#include <stdio.h>
int main(void) {
    float mean = 250, spread = 100, weight = 1.98765432f, bias = 6.01234567f;
    float m = 0, s = 1, w, b;
    FILE *file = fopen("lab.model", "w+");
    if (!file) return 1;
    fprintf(file, "boxes-model 1\\n");
    if (${scaling ? 1 : 0}) fprintf(file, "scaling %.${digits}g %.${digits}g\\n", 250.0, 100.0);
    fprintf(file, "weight %.${digits}g\\nbias %.${digits}g\\n", weight, bias);
    rewind(file);
    for (int ch; (ch = fgetc(file)) != EOF; ) putchar(ch);
    rewind(file);
    if (fscanf(file, "boxes-model 1") != 0) return 1;
    if (${scaling ? 1 : 0} && fscanf(file, " scaling %f %f", &m, &s) != 2) return 1;
    if (fscanf(file, " weight %f bias %f", &w, &b) != 2) return 1;
    fclose(file);
    printf("%.6f %.6f\\n", weight * (310 - mean) / spread + bias, w * (310 - m) / s + b);
}`;
      const out = await run(c);
      expect(out.split("\n").at(-2)).toBe(`${s.before.toFixed(6)} ${s.after!.toFixed(6)}`);
      // The lab writes 250 with all its digits. printf turns it into 2.5e+02 when only 2 are allowed.
      if (digits > 2 || !scaling) expect(out.startsWith(s.file)).toBe(true);
    }
    for (const damage of ["version", "cut"] as Damage[]) expect(savedModel({ digits: 9, scaling: true, damage }).after).toBeNull();
    const whole = savedModel({ digits: 9, scaling: true, damage: "none" });
    expect(whole.after).toBe(whole.before);
    expect(savedModel({ digits: 9, scaling: false, damage: "none" }).after! - whole.before).toBeGreaterThan(100);
  }, 120_000);
});

describe("the slip lab", () => {
  it("has the outputs of the reader in C", async () => {
    const pics = [...SHAPES, ".#...##....#....#...###..", "#..#.#..#.#####...#....#.", "#####....................", "........................."];
    const c = source("predicting-new-data/demos/strangers").replace(/int main[\s\S]*/, `int main(void) {\n    train(200, 1.0f);\n${pics.map((p) => `    show("x", "${p}");`).join("\n")}\n    return 0;\n}\n`);
    const r = trainReader();
    const mine = pics.map((p) => outputs(r, pixels(p)).map((v) => v.toFixed(2)).join(" "));
    const real = (await run(c)).trim().split("\n").map((l) => l.match(/\d\.\d\d/g)!.join(" "));
    expect(mine).toEqual(real);
    // The line is no digit, but the reader is sure. The 1 on the left is not sure at 0.80.
    expect(Math.max(...outputs(r, pixels(pics[5])))).toBeGreaterThan(0.8);
    expect(Math.max(...outputs(r, pixels(pics[3])))).toBeLessThan(0.8);
  }, 60_000);
});

describe("the app lab", () => {
  it("answers and logs like the app of the lesson", async () => {
    for (const file of Object.keys(APP_FILES) as FileState[]) {
      let c = put(source("model-in-an-app/example"), 'const char *requests[] = {"300", "3OO", "4000"};', `const char *requests[] = {${APP_REQUESTS.map((r) => JSON.stringify(r)).join(", ")}};`);
      c = put(c, "i < 3; i++", `i < ${APP_REQUESTS.length}; i++`);
      const text = APP_FILES[file].text;
      c = put(c, '"boxes-model 1\\n250 100\\n2 6\\n100 400\\n"', JSON.stringify(text ?? " "));
      if (text === null) c = put(c, 'load(&m, "boxes.model")', 'load(&m, "nothing.model")');
      const r = await runner.run({ language: "c", code: c, stdin: "" });
      const runs = APP_REQUESTS.map((q) => runApp(file, q));
      if (file === "missing" || file === "newer") expect(r.stdout.trim()).toBe(runs[0].answer);
      else expect(r.stdout.trim().split("\n")).toEqual([...runs.map((x) => x.answer), "--- the log ---", ...runs.map((x) => x.log)]);
    }
    expect(runApp("damaged", "300").stopped).toBe("decide");
  }, 60_000);
});

describe("the drift lab", () => {
  it("rings in the same week as a C loop, for many settings", async () => {
    const settings = [1, 4, 7, 10, 12, 15, 20, 25, 30, 35].flatMap((l) => [1, 2, 3].map((r) => [l, r]));
    const c = `#include <stdio.h>
#include <math.h>
int main(void) {
    const float means[4][8] = {${DRIFT_CASES.map((x) => `{${x.means.join(", ")}}`).join(", ")}};
    const int settings[][2] = {${settings.map((s) => `{${s.join(", ")}}`).join(", ")}};
    for (int s = 0; s < ${settings.length}; s++) {
        for (int c = 0; c < 4; c++) {
            int in_a_row = 0, alarm = 0;
            for (int w = 0; w < 8 && !alarm; w++) {
                in_a_row = fabsf(means[c][w] - 250) / 20 > (float)(settings[s][0] / 10.0) ? in_a_row + 1 : 0;
                if (in_a_row >= settings[s][1]) alarm = w + 1;
            }
            printf("%d ", alarm);
        }
    }
}`;
    expect((await run(c)).trim()).toBe(settings.map(([l, r]) => DRIFT_CASES.map((x) => alarmWeek(x.means, l / 10, r)).join(" ")).join(" "));
    // The rule of the lesson handles all four situations.
    expect(DRIFT_CASES.map((x) => driftVerdict(alarmWeek(x.means, 1, 2), x.begins))).toEqual(["right", "right", "right", "right"]);
    expect(driftVerdict(alarmWeek(DRIFT_CASES[2].means, 3, 1), 4)).toBe("too late");
  }, 60_000);
});

describe("the group lab", () => {
  it("has the results of the C program of the lesson, and every goal can be reached", async () => {
    const out = await run(source("fairness-and-limits/demos/more-examples"));
    const real = [...out.matchAll(/no bar (\d+) of 100, bar (\d+) of 100/g)].map((m) => [Number(m[1]), Number(m[2])]);
    expect(BAR_CHOICES.map((b) => groupResult(b))).toEqual(real);
    const [none, few, , half] = BAR_CHOICES.map((b) => groupResult(b));
    expect(none[1]).toBeLessThan(70);
    expect(together(none, 5)).toBeGreaterThanOrEqual(95);
    expect(together(none, 60)).toBeLessThan(85);
    expect(few[1]).toBeGreaterThan(80);
    expect(Math.min(...half)).toBeGreaterThanOrEqual(99);
  }, 60_000);
});
