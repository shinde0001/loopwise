import { expect, it } from "vitest";
import { ACCESS, accessProgram, accessResult, bondsRight, contract, contractProgram, DERIVED, type Derived, dispatch, dispatchProgram, MAKE_OBJECT, type MakeObject, PAIRS, PLACES, SEATS, type SeatsWay, VCALLS, type VCall } from "@/components/lesson/cppiinherit";
import { runner } from "@/lib/runner";

const run = (code: string) => runner.run({ language: "cpp", stdin: "", code });
const firstError = (r: Awaited<ReturnType<typeof run>>) => r.diagnostics.find((d) => d.severity === "error")?.message ?? "";

it("allows and refuses access like g++, for all 18 programs", async () => {
  for (const access of ACCESS) for (const place of PLACES) for (const kind of ["public", "private"] as const) {
    const a = { access, place, kind }, mine = accessResult(a), r = await run(accessProgram(a));
    if (mine === "ok") expect(r, JSON.stringify(a)).toMatchObject({ status: "ok", stdout: "0\n", diagnostics: [] });
    else expect(firstError(r), JSON.stringify(a)).toMatch(new RegExp(`‘int Car::guests_’ is ${mine} within this context`));
  }
}, 180_000);

it("runs the same label as g++, for all 40 programs, without any warning", async () => {
  for (const virt of [true, false]) for (const derived of Object.keys(DERIVED) as Derived[]) for (const call of Object.keys(VCALLS) as VCall[]) {
    const d = { virt, derived, call }, mine = dispatch(d), r = await run(dispatchProgram(d));
    if (mine === "refused") expect(firstError(r), JSON.stringify(d)).toMatch(/marked ‘override’, but does not override/);
    else expect(r, JSON.stringify(d)).toMatchObject({ status: "ok", stdout: `${mine}\n`, diagnostics: [] });
  }
}, 300_000);

it("keeps or breaks the contract like g++, for all 18 programs", async () => {
  for (const name of [true, false]) for (const seats of Object.keys(SEATS) as SeatsWay[]) for (const make of Object.keys(MAKE_OBJECT) as MakeObject[]) {
    const c = { name, seats, make }, mine = contract(c), r = await run(contractProgram(c));
    if (mine === "Rescue 4") expect(r, JSON.stringify(c)).toMatchObject({ status: "ok", stdout: "Rescue 4\n", diagnostics: [] });
    else expect(firstError(r), JSON.stringify(c)).toMatch(mine === "override" ? /marked ‘override’, but does not override/ : new RegExp(`abstract (class )?type ‘${mine.split(" ")[1]}’`));
  }
}, 180_000);

it("sorts the pairs as the lesson says", () => {
  expect(bondsRight(PAIRS.map((p) => p.bond))).toBe(8);
  expect(bondsRight(PAIRS.map(() => null))).toBe(0);
  expect(["is", "has", "state"].map((b) => PAIRS.filter((p) => p.bond === b).length)).toEqual([2, 4, 2]);
});

it("stops a goods car destroyed through a Car without a virtual destructor, as the lesson says", async () => {
  const r = await run("#include <memory>\nclass Car {\npublic:\n    ~Car() {}\n};\nclass GoodsCar : public Car {\n    int max_kg_ = 500;\n};\nint main() {\n    std::unique_ptr<Car> p = std::make_unique<GoodsCar>();\n    return 0;\n}\n");
  expect(r.stderr).toContain("new-delete-type-mismatch");
}, 60_000);
