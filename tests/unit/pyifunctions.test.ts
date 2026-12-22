import { describe, expect, it } from "vitest";
import { ARGS_DEF, bindCall, BUTTON_NAMES, callText, DECO_CODE, LATE_CODE, pressed, runStack, withCode, withRun, type Deco } from "@/components/lesson/pyifunctions";
import { runner } from "@/lib/runner";

/** Runs one Python program and returns its lines. */
const lines = async (code: string) => {
  const r = await runner.run({ language: "python", stdin: "", code });
  expect(r.stderr).toBe("");
  return r.stdout.replace(/\n$/, "").split("\n");
};

it("Who gets which value: every call binds as in Python", async () => {
  const sets = [[], ["unit"], ["driver"], ["station"], ["unit", "driver"], ["unit", "station"], ["driver", "station"], ["unit", "driver", "station"]];
  const all = [0, 1, 2, 3].flatMap((p) => sets.map((n) => ({ p, n })));
  const real = await lines(`${ARGS_DEF}\n    print(repr(station), counts, repr(unit), notes, sep="|")\n` + all.map(({ p, n }) => `try:\n    ${callText(p, n)}\nexcept TypeError as e:\n    print(e)`).join("\n"));
  all.forEach(({ p, n }, i) => {
    const r = bindCall(p, n);
    expect(real[i]).toBe(r.error ?? [r.station, r.counts, r.unit, r.notes].join("|"));
  });
}, 30_000);

it("The buttons answer as in Python, after every round of the loop", async () => {
  for (const fix of ["none", "default", "factory"] as const) {
    // Press all existing buttons at the end of each round.
    const code = `buttons = []\n${LATE_CODE[fix]}\n    print(*[b() for b in buttons])`;
    expect(await lines(code)).toEqual(BUTTON_NAMES.map((_, m) => BUTTON_NAMES.slice(0, m + 1).map((__, i) => pressed(fix, i, m + 1)).join(" ")));
  }
}, 30_000);

it("Stacked decorators print what Python prints", async () => {
  const d: Deco[] = ["logged", "twice"];
  const stacks: Deco[][] = [[], ...d.map((a) => [a]), ...d.flatMap((a) => d.map((b) => [a, b])), ...d.flatMap((a) => d.flatMap((b) => d.map((c) => [a, b, c])))];
  const code = `${DECO_CODE.logged}\n${DECO_CODE.twice}\n` + stacks.map((s) => `${s.map((x) => `@${x}\n`).join("")}def job():\n    print("beep")\njob()\nprint("-")`).join("\n");
  expect((await lines(code)).join("\n")).toBe(stacks.map((s) => [...runStack(s), "-"].join("\n")).join("\n"));
}, 30_000);

describe("Where does it fail", () => {
  for (const fail of ["nowhere", "setup", "block"] as const) for (const safe of [false, true])
    it(`${fail}, finally ${safe}`, async () => expect(await lines(withCode(fail, safe))).toEqual(withRun(fail, safe)), 30_000);
});
