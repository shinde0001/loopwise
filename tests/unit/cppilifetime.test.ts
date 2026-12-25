import { expect, it } from "vitest";
import { runner } from "@/lib/runner";

const run = (code: string) => runner.run({ language: "cpp", stdin: "", code });

/* lifetime */
import { PLACES2, type Place2, shapeProgram, shapeRun } from "@/components/lesson/cppilifetime";
it("the lifetime lab prints what the real program prints, for all 8 shapes", async () => {
  for (const place of Object.keys(PLACES2) as Place2[]) for (const threeFirst of [true, false]) {
    const s = { place, threeFirst }, r = await run(shapeProgram(s));
    expect(r, JSON.stringify(s)).toMatchObject({ status: "ok", stdout: shapeRun(s).join("\n") + "\n", diagnostics: [] });
  }
}, 120_000);
/* end of lifetime */

/* raii */
import { sendProgram, sendRun, type Style, STYLES } from "@/components/lesson/cppilifetime";
it("the guard lab prints what the real program prints, for all 12 cases", async () => {
  for (const style of Object.keys(STYLES) as Style[]) for (const wind of [20, 60] as const) for (const doors of [true, false]) {
    const s = { style, wind, doors }, r = await run(sendProgram(s));
    expect(r, JSON.stringify(s)).toMatchObject({ status: "ok", stdout: sendRun(s).join("\n") + "\n", diagnostics: [] });
  }
}, 120_000);
/* end of raii */

/* heap-and-new */
import { HEAP_LINES, heapProgram, heapRun, type HeapLine } from "@/components/lesson/cppilifetime";
import { explainRun as explainHeap } from "@/lib/diagnostics/explain";

const heapCases = (): HeapLine[][] => {
  const all = Object.keys(HEAP_LINES) as HeapLine[], out: HeapLine[][] = [[]];
  for (const a of all) { out.push([a]); for (const b of all) out.push([a, b]); }
  return [...out, ["useP", "deleteP", "useP"], ["copy", "deleteP", "useQ"], ["copy", "deleteP", "deleteQ"], ["copy", "nullP", "deleteQ", "useP"], ["nullP", "deleteP", "useQ"], ["copy", "useQ", "deleteQ", "useP", "deleteP"], ["copy", "nullP", "useQ", "deleteQ"]];
};
it("the heap lab ends like the real program, with the memory check", async () => {
  for (const lines of heapCases()) {
    const mine = heapRun(lines), r = await run(heapProgram(lines)), what = lines.join(",");
    expect(r.stdout.trim(), what).toBe(mine.out);
    if (mine.stop === null) expect(r.status, what).toBe("ok");
    else expect(explainHeap(r)[0]?.mistake, what).toBe({ "after-free": "use-after-free", "double-free": "double-free", null: "null-pointer" }[mine.end as string]);
  }
}, 600_000);
/* end of heap-and-new */

/* unique-ptr */
import { OWNER_LINES, ownerProgram, ownerRun, type OwnerLine } from "@/components/lesson/cppilifetime";
import { explainRun as explainOwner } from "@/lib/diagnostics/explain";

it("the owner lab says goodbye like the real program", async () => {
  const all = (Object.keys(OWNER_LINES) as OwnerLine[]), cases: OwnerLine[][] = [[]];
  for (const a of all) { cases.push([a]); for (const b of all) if (a !== "copy") cases.push([a, b]); }
  cases.push(["move", "make", "move", "useB"], ["make", "make", "resetA", "useB"], ["move", "make", "useA", "useB"], ["make", "move", "resetB", "make"]);
  for (const lines of cases) {
    const mine = ownerRun(lines), r = await run(ownerProgram(lines)), what = lines.join(",");
    if (mine.refused) { expect(explainOwner(r)[0]?.mistake, what).toBe("copy-owner"); continue; }
    expect(r.stdout.trim(), what).toBe(mine.out.join("\n"));
    if (mine.stop === null) expect(r.status, what).toBe("ok");
    else expect(explainOwner(r)[0]?.mistake, what).toBe("null-pointer");
  }
}, 600_000);
/* end of unique-ptr */

/* shared-ptr */
import { SHARED_STEPS, type SharedStep, sharedBody, sharedProgram, sharedRun } from "@/components/lesson/cppilifetime";

it("counts owners and destroys forecasts in the same order as the real shared_ptr", async () => {
  const all: SharedStep[][] = [[]];
  for (const a of SHARED_STEPS) for (const b of SHARED_STEPS) all.push([a, b]);
  for (const a of SHARED_STEPS) for (const b of SHARED_STEPS) for (const c of ["make", "b = a", "a.reset", "c = b"] as SharedStep[]) all.push(["make", a, b, c]);
  all.push(["make", "b = a", "c = b", "make", "b = a", "make", "c.reset", "b.reset"]);
  const head = sharedProgram([]).split("int main() {")[0];
  const code = `${head}int main() {\n${all.map((s) => `{\n${sharedBody(s).join("\n")}\n}\nstd::cout << "--\\n";`).join("\n")}\nreturn 0;\n}\n`;
  const r = await run(code);
  expect(r.status, r.stderr).toBe("ok");
  const want = all.map((s) => { const x = sharedRun(s); return [...x.during, "end of main", ...x.end, "--"].join("\n"); }).join("\n");
  expect(r.stdout.trim()).toBe(want);
  expect((await run(sharedProgram(["make", "b = a"]))).stdout).toBe("Forecast 1 made\nend of main\nForecast 1 gone\n");
}, 120_000);
/* end of shared-ptr */

/* copy-and-move */
import { COPY_PARAMS, type CopyParam, copyProgram, copyResult } from "@/components/lesson/cppilifetime";

it("copies, moves and refuses like the compiler, for all 12 programs", async () => {
  for (const param of Object.keys(COPY_PARAMS) as CopyParam[]) for (const move of [false, true]) for (const dtor of [false, true]) {
    const c = { param, move, dtor }, mine = copyResult(c), r = await run(copyProgram(c));
    if (mine) expect(r, JSON.stringify(c)).toMatchObject({ status: "ok", stdout: `${mine.join("\n")}\n`, diagnostics: [] });
    else expect(r.diagnostics.find((d) => d.severity === "error")?.message, JSON.stringify(c)).toMatch(/cannot bind non-const lvalue reference of type ‘Log&’ to an rvalue/);
  }
}, 120_000);
/* end of copy-and-move */
