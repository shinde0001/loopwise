import { describe, expect, it } from "vitest";
import { type Boarding, boarded, boardProgram, BODIES_CPP, type BodyCpp, chosen, GIVEN, type Given, KINDS, type Kind, priceProgram, priceResult, ROUTES, SHOW_CALLS, type Show, SHOWS, speedFound, speedProgram, USES_CPP } from "@/components/lesson/cppfunctions";
import { route } from "@/components/lesson/functions";
import { explainRun } from "@/lib/diagnostics/explain";
import { runner } from "@/lib/runner";

const run = (code: string) => runner.run({ language: "cpp", stdin: "", code });
const words = (s: string) => s.trim().split("\n").filter(Boolean);

it("the program goes from line to line as the real one does", async () => {
  for (const r of ROUTES) {
    const mine = route(r);
    const real = await runner.trace({ language: "cpp", code: r.code, stdin: "" });
    const lines = r.code.split("\n");
    expect(real.steps.map((s) => s.line).filter((l) => /;$/.test(lines[l - 1]))).toEqual(mine.path.map((p) => p.line));
    expect((await run(r.code)).stdout).toBe(mine.out);
  }
}, 90_000);

it("prints and gives back what the real function does", async () => {
  for (const b of Object.keys(BODIES_CPP) as BodyCpp[]) for (let use = 0; use < USES_CPP.length; use++) {
    const mine = priceResult(b, use), r = await run(priceProgram(b, use));
    expect(r.status, `${b} ${use}`).toBe(mine.refused ? "compile_error" : "ok");
    expect(words(r.stdout)).toEqual(mine.shown);
    expect(r.diagnostics.filter((d) => d.severity === "warning")).toEqual([]);
  }
}, 90_000);

it("finds the same speed as the compiler, for all 16 programs", async () => {
  for (let i = 0; i < 16; i++) {
    const p = { outside: !!(i & 1), parameter: !!(i & 2), local: !!(i & 4), block: !!(i & 8) };
    const mine = speedFound(p), r = await run(speedProgram(p));
    expect(r.status, speedProgram(p)).toBe(mine.error ? "compile_error" : "ok");
    if (!mine.error) expect(words(r.stdout)).toEqual(mine.seen.map(String));
    else expect(r.diagnostics.some((d) => d.message.includes(mine.error === "twice" ? "shadows a parameter" : "not declared"))).toBe(true);
  }
}, 120_000);

it("copies, changes and refuses like the compiler, for all 18 programs", async () => {
  for (const kind of Object.keys(KINDS) as Kind[]) for (const given of Object.keys(GIVEN) as Given[]) for (const adds of [true, false]) {
    const b: Boarding = { kind, given, adds }, mine = boarded(b), r = await run(boardProgram(b));
    expect(r.status, boardProgram(b)).toBe(mine.refused ? "compile_error" : "ok");
    if (!mine.refused) expect(words(r.stdout)).toEqual([String(mine.inside), String(mine.main)]);
    else expect(boardProgram(b).split("\n")[r.diagnostics.find((d) => d.severity === "error")!.line! - 1]).toContain(mine.refused === "call" ? "board(" : "guests + 5");
  }
}, 120_000);

describe("which show is called", () => {
  const body: Record<Show, string> = { int: "int n) { return \"int\"; }", double: "double x) { return \"double\"; }", string: "const std::string& s) { return \"string\"; }", two: "int n, int width = 4) { return \"two\"; }" };
  const sets = Array.from({ length: 16 }, (_, i) => new Set(SHOWS.map((s) => s.id).filter((_, k) => i & (1 << k))));
  it("chooses like the compiler, for every set of functions and every call", async () => {
    const args = ["12", "2.5", "'A'", "\"Edda\"", "12, 6"];
    // One program with one namespace for each set. `requires` asks whether a call is allowed, without stopping the compiler.
    const code = `#include <iostream>\n#include <string>\n${sets.map((s, i) => `namespace n${i} { void show(); ${[...s].map((id) => `const char* show(${body[id].replace(/ (n|x|s)\)/, ")").replace("int n,", "int,").replace("int width", "int")}`).join(" ")} }`).join("\n")}\nint main() {\n${sets.map((_, i) => `{ auto f = [](auto... a) { if constexpr (requires { n${i}::show(a...); }) std::cout << n${i}::show(a...) << "\\n"; else std::cout << "refused\\n"; };\n${args.map((a) => `f(${a});`).join(" ")} }`).join("\n")}\n}`;
    const r = await run(code);
    expect(r.status, JSON.stringify(r.diagnostics.slice(0, 3))).toBe("ok");
    expect(words(r.stdout)).toEqual(sets.flatMap((s) => SHOW_CALLS.map((c) => { const x = chosen(s, c.type); return x === "none" || x === "ambiguous" ? "refused" : x; })));
  }, 60_000);
  it("knows the difference between no function and two equal ones", async () => {
    const f = (ids: Show[], call: string) => run(`#include <iostream>\n#include <string>\n${ids.map((id) => `const char* show(${body[id]}`).join("\n")}\nint main() { show(${call}); }`);
    expect(chosen(new Set<Show>(["int", "two"]), "double")).toBe("ambiguous");
    expect((await f(["int", "two"], "2.5")).diagnostics.some((d) => d.message.includes("ambiguous"))).toBe(true);
    expect(chosen(new Set<Show>(["int", "double"]), "text")).toBe("none");
    expect((await f(["int", "double"], "\"Edda\"")).status).toBe("compile_error");
  }, 60_000);
});

const f = "int f(int n) {\nreturn n;\n}\n", main = (call: string) => `int main() {\n${call}\n}\n`;
it.each([
  ["argument-count", f + main('std::cout << f(1, 2);')], ["argument-count", f + main('std::cout << f();')],
  ["missing-return", "int f(int n) {\nn = n + 1;\n}\n" + main("std::cout << f(1);")],
  ["missing-return", "int f(int n) {\nif (n > 5) {\nreturn 1;\n}\n}\n" + main("std::cout << f(1);")],
  ["void-as-value", "void f() {\n}\n" + main("std::cout << f();")], ["void-as-value", "void f() {\n}\n" + main("int x = f();")],
  ["return-mismatch", "void f() {\nreturn 1;\n}\n" + main("f();")], ["return-mismatch", "int f() {\nreturn;\n}\n" + main("f();")],
  ["call-parentheses", "void f() {\n}\n" + main("f;")], ["nested-function", main("void f() {\n}\nf();")],
  ["header-semicolon", "void f();\n{\n}\n" + main("f();")], ["type-in-call", f + main("std::cout << f(int 5);")],
  ["declared-twice", "int f(int n) {\nint n = 1;\nreturn n;\n}\n" + main("f(1);")],
  ["unused-variable", "void f(int n) {\n}\n" + main("f(1);")], ["missing-type", "f() {\nreturn 1;\n}\n" + main("f();")],
  ["reference-needs-variable", "void f(int& n) {\nn = 1;\n}\n" + main("f(5);")], ["reference-needs-variable", "void f(int& n) {\nn = 1;\n}\n" + main("double d = 1.5;\nf(d);")],
  ["reference-needs-variable", "void f(std::string& s) {\ns += \"x\";\n}\n" + main("f(\"a\");")],
  ["const-change", "void f(int& n) {\nn = 1;\n}\n" + main("const int x = 1;\nf(x);")], ["const-change", "void f(const int& n) {\nn = 1;\n}\n" + main("f(1);")],
  ["reference-empty", main("int& r;")], ["dangling", "int& f() {\nint x = 5;\nreturn x;\n}\n" + main("f();")],
  ["number-as-text", "void f(const std::string& s) {\nstd::cout << s;\n}\n" + main("f(5);")],
  ["ambiguous-call", "void f(int a, double b) {\nstd::cout << a << b;\n}\nvoid f(double a, int b) {\nstd::cout << a << b;\n}\n" + main("f(1, 1);")],
  ["no-matching-function", "void f(int a) {\nstd::cout << a;\n}\nvoid f(int a, int b) {\nstd::cout << a << b;\n}\n" + main("f();")],
  ["overload-by-return", f + "double f(int n) {\nreturn n;\n}\n" + main("f(1);")], ["defined-twice", f + "int f(int m) {\nreturn m;\n}\n" + main("f(1);")],
  ["default-order", "void f(int a = 1, int b) {\nstd::cout << a << b;\n}\n" + main("f(1, 2);")],
  ["default-twice", "void f(int a = 1);\nvoid f(int a = 1) {\nstd::cout << a;\n}\n" + main("f();")],
])("explains %s first", async (mistake, code) => {
  const found = explainRun(await run(`#include <iostream>\n#include <string>\n${code}`));
  expect(found[0]?.mistake, JSON.stringify(found)).toBe(mistake);
}, 60_000);
