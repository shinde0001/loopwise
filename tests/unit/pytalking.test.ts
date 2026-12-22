import { describe, expect, it } from "vitest";
import { ENDS, fillGap, GAP_VALUES, gapGoals, type Gap, inputGoals, labPrint, printCode, printGoals, readAs, SEPS, showFloat } from "@/components/lesson/pytalking";
import { explainRun } from "@/lib/diagnostics/explain";
import { runner } from "@/lib/runner";

const run = (code: string, stdin = "") => runner.run({ language: "python", code, stdin });

it("print: every gap and every ending behaves like real Python", async () => {
  const all = SEPS.flatMap((sep) => ENDS.map((end) => ({ sep, end })));
  const real = await run(all.map((s) => `${printCode(s)}\nprint("@@")`).join("\n"));
  expect(real.stdout).toBe(all.map((s) => `${labPrint(s)}@@\n`).join(""));
  expect(new Set(all.flatMap(printGoals)).size).toBe(5);
  expect(printGoals({ sep: null, end: null })).toEqual([]);
}, 30_000);

describe("input", () => {
  const typed = ["45", "2.5", "ninety", "2,5", "", " ", " 7 ", "007", "0", "-0", "-3", "+7", "--3", "1_000", "1__0", "_1", "4 2", "5.", ".5", ".", "1e3", "1e-7", "1e300", "2e308", "-.25", "0.0001", "0.00001", "123456789012", "1e16", "1e15", "inf", "-Infinity", "nan", "+nan", "it's", 'say "a"', "a'b\"c", "back\\n", "0x1F", "3.", "1_0.5_0", "1e5_0", "1_.5"];
  it("the three programs do what real Python does", async () => {
    const code = `for t in ${JSON.stringify(typed)}:
    print(repr(t), t + t, sep="|")
    for f in (int, float):
        try:
            v = f(t)
            print(v, v + v, sep="|")
        except ValueError as e:
            print("ValueError:", e)`;
    const say = (way: "text" | "int" | "float", t: string) => { const r = readAs(way, t); return r.ok ? `${r.value}|${r.twice}` : r.error; };
    const real = await run(code);
    expect(real.stdout.trimEnd().split("\n")).toEqual(typed.flatMap((t) => [say("text", t), say("int", t), say("float", t)]));
  }, 30_000);
  it("all goals can be reached, and an ordinary number reaches only one", () => {
    expect(inputGoals("45")).toEqual(["add"]);
    expect(inputGoals("2.5")).toEqual(["point"]);
    expect(inputGoals("ninety")).toEqual(["refuse"]);
    expect(inputGoals(" 007")).toEqual(["add", "zeros", "spaces"]);
    expect(inputGoals("0")).toEqual(["add"]);
    expect(showFloat(5)).toBe("5.0");
  });
});

it("f-strings: every gap of the lab is filled like in real Python", async () => {
  const all: Gap[] = GAP_VALUES.flatMap((value) => [0, 1, 4, 8, 10, 12].flatMap((width) => (["", "<", ">"] as const).flatMap((align) => [null, 1, 2, 3].map((digits) => ({ value, width, align, digits })))));
  const code = GAP_VALUES.map((v) => `${v.name} = ${v.code}`).join("\n") + "\n" + all.map((g) => `try:\n    print(f"[${fillGap(g).code}]")\nexcept ValueError as e:\n    print("ValueError:", e)`).join("\n");
  const real = await run(code);
  expect(real.stdout.trimEnd().split("\n")).toEqual(all.map((g) => { const r = fillGap(g); return r.error ?? `[${r.shows}]`; }));
  expect(new Set(all.flatMap(gapGoals)).size).toBe(5);
}, 30_000);

it("explains the typical mistakes of this module", async () => {
  for (const [code, mistake] of [['print("a", seperator="-")', "unknown-setting"], ['x = "2.5"\nprint(f"{x:.2f}")', "format-code"], ['x = 1\nprint(f"{x")', "f-string-gap"], ['print(f"{}")', "f-string-gap"]] as const) {
    expect(explainRun(await run(code))[0].mistake).toBe(mistake);
  }
}, 30_000);
