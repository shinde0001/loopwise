import { describe, expect, it } from "vitest";
import { catchGoals, catchRun, DAYS, fits, PLACES, placeCode, placeGoals, placeRun, sameWords, signalCode, signalGoals, signalRun, SIGNALS, TRY_LINES, tryCode, TYPES, WAY_CODE, WAYS } from "@/components/lesson/pyierrors";
import { runner } from "@/lib/runner";

const py = JSON.stringify;
/** Runs many small programs in one Python, and returns for each one its screen and the error that left it. */
const runAll = async (codes: string[]) => {
  const r = await runner.run({ language: "python", stdin: "", code: `import contextlib, io, json\nresults = []\nfor code in ${py(codes)}:\n    screen, stopped = io.StringIO(), ""\n    with contextlib.redirect_stdout(screen):\n        try:\n            exec(code, {})\n        except Exception as e:\n            stopped = type(e).__name__ + ": " + str(e)\n    results.append([screen.getvalue().splitlines(), stopped])\nprint(json.dumps(results))\n` });
  expect(r.stderr).toBe("");
  return JSON.parse(r.stdout) as [string[], string][];
};

describe("Which except takes it?", () => {
  const all = TRY_LINES.flatMap((line) => TYPES.flatMap((a) => TYPES.map((b) => ({ line, a, b }))));
  it("prints what Python prints, for every line and every pair of types", async () => {
    const real = await runAll(all.map(({ line, a, b }) => `line = ${py(line)}\n${tryCode(a, b).join("\n")}`));
    all.forEach(({ line, a, b }, i) => {
      const r = catchRun(line, a, b);
      expect([r.out, r.plan === null ? r.error : ""]).toEqual([real[i][0], real[i][1].split(":")[0]]);
      expect(r.marks).toHaveLength(8);
    });
  });
  it("knows the families", async () => {
    const pairs = TYPES.flatMap((a) => TYPES.map((b) => [a, b] as const));
    const [[lines]] = await runAll([pairs.map(([a, b]) => `print(issubclass(${a}, ${b}))`).join("\n")]);
    expect(pairs.map(([a, b]) => (fits(a, b) ? "True" : "False"))).toEqual(lines);
  });
  it("gives every goal to some setting, and not all at the start", () => {
    expect(new Set(all.flatMap(({ line, a, b }) => catchGoals(line, a, b))).size).toBe(5);
    expect(catchGoals("Mira;42", "ValueError", "IndexError")).toEqual(["calm"]);
    expect(catchGoals("Mira", "ValueError", "LookupError")).toEqual(["b", "parent"]);
    expect(catchGoals("Mira;4x", "Exception", "ValueError")).toEqual(["useless"]);
  });
});

it("Every way out: the words are those of the real function", async () => {
  const real = await runAll(WAYS.map((w) => `${WAY_CODE}\n\n${w.call}`));
  expect(real.map((r) => r[0])).toEqual(WAYS.map((w) => [...w.words]));
  expect(real.map((r) => r[1].split(":")[0])).toEqual(["", "", "", "TypeError"]);
  expect(sameWords(new Set(["finally"]), ["finally"])).toBe(true);
  expect(sameWords(new Set(["finally", "after"]), ["finally"])).toBe(false);
});

it("How to say no: every setting behaves like the program on the screen", async () => {
  const all = DAYS.flatMap((d) => SIGNALS.flatMap((s) => [false, true].map((c) => [d, s, c] as const)));
  const real = await runAll(all.map((x) => signalCode(...x)));
  all.forEach((x, i) => { const r = signalRun(...x); expect([r.out, r.stopped]).toEqual(real[i]); });
  expect(new Set(all.flatMap((x) => signalGoals(...x))).size).toBe(5);
  expect(signalGoals(DAYS[0], "return -1", false)).toEqual(["wrong"]);
  expect(signalGoals(DAYS[1], "return 0", true)).toEqual(["blamed"]);
});

it("One try, four places: every setting behaves like the program on the screen", async () => {
  const all = PLACES.flatMap(([p]) => (["ValueError", "Exception"] as const).flatMap((k) => [false, true].map((b) => [p, k, b] as const)));
  const real = await runAll(all.map((x) => placeCode(...x)));
  all.forEach((x, i) => { const r = placeRun(...x); expect([r.out, r.stopped]).toEqual([real[i][0], real[i][1].split(":")[0]]); });
  expect(new Set(all.flatMap((x) => placeGoals(...x))).size).toBe(4);
});
