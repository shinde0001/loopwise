import { describe, expect, it } from "vitest";
import { BUILD_SOURCE, callText, evaluate, expand, FEE_BODIES, FEE_CALLS, keep, LEVELS, meant, printed } from "@/components/lesson/preprocessing";
import { explainRun } from "@/lib/diagnostics/explain";
import { runner } from "@/lib/runner";

const run = (code: string, stdin = "") => runner.run({ language: "c", code, stdin });
const main = (body: string) => `#include <stdio.h>\n#include <assert.h>\nint main(void) {\n${body}\nreturn 0;\n}`;

it("the macro lab pastes and calculates like the real preprocessor and compiler", async () => {
  // #x turns the text after the preprocessor into a string, so the real program can show it.
  const code = ["#include <stdio.h>", "#define TEXT(x) #x", "#define SHOW(x) TEXT(x)", "int main(void) {"];
  FEE_BODIES.forEach((b) => {
    code.push(`#define FEE(amount) ${b}`, ...FEE_CALLS.map((c) => `printf("%s|%d\\n", SHOW(${callText(c)}), ${callText(c)});`), "#undef FEE");
  });
  const r = await run([...code, "return 0;", "}"].join("\n"));
  expect(r.status).toBe("ok");
  expect(r.stdout.trim().split("\n")).toEqual(FEE_BODIES.flatMap((b) => FEE_CALLS.map((c) => `${expand(b, c)}|${evaluate(expand(b, c))}`)));
  expect(FEE_CALLS.map(meant)).toEqual([10, 20, 100, 100]);
  expect(evaluate("-7 / 2 + (3 - 10) * 2")).toBe(-17);
});

it("the build lab keeps the same lines as the real preprocessor, for every setting", async () => {
  for (const debug of [false, true]) for (const level of LEVELS) {
    const d = { ...(debug ? { DEBUG: 1 } : {}), ...(level === null ? {} : { LEVEL: level }) };
    const top = [debug ? "#define DEBUG 1" : "", level === null ? "" : `#define LEVEL ${level}`, "#include <stdio.h>"].join("\n");
    const r = await run(`${top}\n${BUILD_SOURCE.join("\n")}`);
    expect(r.stdout.trim().split("\n"), JSON.stringify(d)).toEqual(printed(BUILD_SOURCE, d));
  }
  expect(keep(["#if A", "a", "#if B", "b", "#else", "c", "#endif", "#elif defined(C)", "d", "#endif"], { C: 1 })).toEqual([false, false, false, false, false, false, false, false, true, false]);
}, 60_000);

describe("messages for this module", () => {
  const cases: [string, string][] = [
    ["multi-statement-macro", main("#define PAY(n) paid += (n); count++\nint paid = 0, count = 0;\nif (paid > 0)\n    PAY(5);\nprintf(\"%d %d\", paid, count);")],
    ["macro-arguments", main("#define MAX(a, b) ((a) > (b) ? (a) : (b))\nprintf(\"%d\", MAX(1, 2, 3));")],
    ["if-no-expression", "#include <stdio.h>\n#define DEBUG\nint main(void) {\n#if DEBUG\nprintf(\"x\");\n#endif\nreturn 0;\n}"],
    ["error-directive", "#define MACHINES 0\n#if MACHINES < 1\n#error \"MACHINES must be at least 1\"\n#endif\nint main(void) { return 0; }"],
    ["static-assert-failed", "#include <assert.h>\nstatic_assert(sizeof(int) == 1, \"int must be one byte\");\nint main(void) { return 0; }"],
    ["assertion-failed", main("int notes = -1;\nassert(notes >= 0);")],
  ];
  for (const [mistake, code] of cases) it(mistake, async () => expect(explainRun(await run(code))[0]?.mistake).toBe(mistake));
  it("names the line of the failed assert", async () => expect(explainRun(await run(main("int notes = -1;\nassert(notes >= 0);")))[0]?.line).toBe(5));
});
