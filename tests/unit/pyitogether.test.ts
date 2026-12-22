import { describe, expect, it } from "vitest";
import { familyCode, FAMILY, opLine, type Own, promiseCode, promiseGoals, promiseRun, searchGoals, searchPrice, STATION_OPS, stationCode, stationGoals, stationStep, type Design } from "@/components/lesson/pyitogether";
import { runner } from "@/lib/runner";

const run = (code: string) => runner.run({ language: "python", stdin: "", code });
/** Runs many programs in one go. Returns for each its printed lines, plus the last line of an error. */
const each = async (programs: string[]) => {
  const r = await run(`import contextlib, io\nfor code in ${JSON.stringify(programs)}:\n    out = io.StringIO()\n    try:\n        with contextlib.redirect_stdout(out):\n            exec(code, {"__name__": "lab"})\n    except Exception as e:\n        out.write(type(e).__name__ + ": " + str(e))\n    print(repr(out.getvalue().strip()))\n`);
  expect(r.stderr).toBe("");
  return r.stdout.trim().split("\n").map((l) => l.slice(1, -1).replace(/\\n/g, "\n").replace(/\\'/g, "'"));
};
const OWNS: Own[] = ["none", "replace", "extend"];

describe("Where does Python find it?", () => {
  it("prints what Python prints, in every setting", async () => {
    const all = OWNS.flatMap((e) => OWNS.flatMap((c) => FAMILY.map((f, cls) => ({ e, c, f, cls }))));
    const real = await each(all.map(({ e, c, f }) => `${familyCode(e, c)}\n\nprint(${f}().price(10))`));
    expect(real).toEqual(all.map(({ e, c, cls }) => String(searchPrice(cls, e, c).value)));
  });
  it("can reach every goal", () => {
    expect(searchGoals(2, "none", "none")).toContain("top");
    expect(searchGoals(2, "extend", "extend")).toContain("three");
    expect(searchGoals(2, "none", "extend")).toContain("150");
    expect(searchGoals(2, "replace", "extend")).toContain("cut");
    expect(searchPrice(2, "extend", "extend").path).toEqual(["ElectricCargo", "ElectricBike", "Bike"]);
  });
});

it("Is a list, or has a list: every path of three lines behaves like Python", async () => {
  for (const design of ["is", "has"] as Design[]) {
    const paths = STATION_OPS.flatMap((a) => STATION_OPS.flatMap((b) => STATION_OPS.map((c) => [a, b, c])));
    const show = design === "is" ? "print(list(station))" : "print(station.bikes)";
    const real = await each(paths.map((p) => `${stationCode(design)}\n\nstation = Station()\n${p.map((o) => `try:\n    ${opLine(o)}\nexcept Exception as e:\n    print(type(e).__name__ + ": " + str(e))\n${show}`).join("\n")}`));
    const mine = paths.map((p) => {
      let bikes: number[] = [];
      return p.flatMap((o) => { const r = stationStep(design, bikes, o); bikes = r.bikes; return [...(r.error ? [r.error] : []), `[${bikes.join(", ")}]`]; }).join("\n");
    });
    expect(real).toEqual(mine);
  }
  const o = STATION_OPS[4];
  expect(stationGoals("is", o, stationStep("is", [7, 8, 9], o))).toEqual(expect.arrayContaining(["over", "twice"]));
  expect(stationGoals("has", o, stationStep("has", [], o))).toContain("shut");
}, 30_000);

it("Who notices the gap: all eight settings, with Python's own words", async () => {
  const all = [true, false].flatMap((a) => [true, false].flatMap((p) => [true, false].map((l) => [a, p, l] as const)));
  const real = await each(all.map(([a, p, l]) => promiseCode(a, p, l)));
  expect(real).toEqual(all.map(([a, p, l]) => { const r = promiseRun(a, p, l); return [...r.out, r.error].filter(Boolean).join("\n"); }));
  const won = all.flatMap(([a, p, l]) => promiseGoals(a, p, l)).filter(Boolean);
  expect(new Set(won)).toEqual(new Set(["free", "half", "early", "kept"]));
});
