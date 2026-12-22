import { describe, expect, it } from "vitest";
import { board, boardGoals, type Board, fixedText, firstValue, inputGoals, type Kind, lineGoals, plainText, readTwo, type Way, WEIGHTS } from "@/components/lesson/cpptalking";
import { explainRun } from "@/lib/diagnostics/explain";
import { runner } from "@/lib/runner";

const run = async (body: string, stdin = "") => {
  const r = await runner.run({ language: "cpp", stdin, code: `#include <iomanip>\n#include <iostream>\n#include <sstream>\n#include <string>\n#include <vector>\nint main() {\n${body}\nreturn 0;\n}` });
  expect(r.status, JSON.stringify(r.diagnostics) + r.stderr).toBe("ok");
  return r.stdout;
};

describe("The weight board", () => {
  it("writes numbers exactly like std::cout, also in the exact middle", async () => {
    const values = [...WEIGHTS.map(Number), 0, 0.5, 1.5, 2.5, 0.125, 0.375, 2.675, 99.96, 999.5, 1234565, 1234567, 0.0001, 0.00001, 0.000123456, 1e21, -7.05, -0.001, 1e-9];
    const real = await run(`for (double v : {${values.map((v) => v.toExponential(20)).join(", ")}}) {\nfor (int d = 0; d <= 6; d++) std::cout << std::fixed << std::setprecision(d) << v << " " << std::defaultfloat << v << " ";\nstd::cout << "\\n";\n}`);
    expect(real.trimEnd().split("\n").map((l) => l.trim())).toEqual(values.map((v) => [0, 1, 2, 3, 4, 5, 6].map((d) => `${fixedText(v, d)} ${plainText(v, d)}`).join(" ")));
  }, 60_000);
  it("fills fields like std::setw", async () => {
    const all: Board[] = [];
    for (const fixed of [true, false]) for (const digits of [null, 0, 2]) for (const width of [0, 4, 8, 12]) all.push({ fixed, digits, rows: [{ value: "2350.25", width }, { value: "96", width: 0 }] });
    const real = await run(all.map((b) => `{ std::ostringstream o; o${b.fixed ? " << std::fixed" : ""}${b.digits === null ? "" : ` << std::setprecision(${b.digits})`} << "";\n${b.rows.map((r) => `o ${r.width ? `<< std::setw(${r.width})` : ""} << ${Number(r.value).toExponential(20)} << "|\\n";`).join("\n")}\nstd::cout << o.str(); }`).join("\n"));
    expect(real).toBe(all.flatMap((b) => board(b).map((r) => `${r.shows}|\n`)).join(""));
  }, 60_000);
  it("reaches every goal", () => {
    const b = (fixed: boolean, digits: number | null, w1: number, w2: number): Board => ({ fixed, digits, rows: [{ value: "2350.25", width: w1 }, { value: "812.75", width: w2 }] });
    expect(boardGoals(b(true, 2, 10, 10))).toEqual(["points"]);
    expect(boardGoals(b(false, null, 10, 0))).toEqual(["forget"]);
    expect(boardGoals(b(false, null, 4, 0))).toEqual(["narrow"]);
    expect(boardGoals(b(false, 2, 0, 0))).toEqual(["science"]);
    expect(boardGoals(b(false, null, 0, 0))).toEqual([]);
  });
});

/** The real readings of one pair of ways, for many inputs in one program. */
async function same(ways: [Way, Way], inputs: string[], old: [string, string]) {
  const type = (w: Way) => (w === "line" || w === "ws line" ? "std::string" : w);
  const first = (w: Way, v: string) => (w === "int" || w === "double" ? v : w === "char" ? `'${v}'` : JSON.stringify(v));
  const read = (w: Way, n: string) => (w === "line" ? `std::getline(in, ${n});` : w === "ws line" ? `std::getline(in >> std::ws, ${n});` : `in >> ${n};`);
  const real = await run(`for (const std::string& text : std::vector<std::string>{${inputs.map((i) => JSON.stringify(i)).join(", ")}}) {
std::istringstream in(text); ${type(ways[0])} a = ${first(ways[0], old[0])}; ${type(ways[1])} b = ${first(ways[1], old[1])};
${read(ways[0], "a")} bool fa = in.fail(); ${read(ways[1], "b")} bool fb = in.fail();
in.clear(); std::string rest; char c = 0; while (in.get(c)) rest += c == '\\n' ? '$' : c;
std::cout << a << "~" << fa << "~" << b << "~" << fb << "~" << rest << "\\n";\n}`);
  // Where the lab says "the program waits", this program has reached the end of its text instead.
  const mine = inputs.map((i) => { const [a, b] = readTwo(ways, i, old); return `${a.value}~${+(a.failed || a.waits)}~${b.value}~${+(b.failed || b.waits)}~${i.slice(b.at).replaceAll("\n", "$")}`; });
  expect(real.trimEnd().split("\n")).toEqual(mine);
  for (const i of inputs) { const [a, b] = readTwo(ways, i, old); expect([...a.pieces, ...b.pieces].map((p) => p.text).join("") + i.slice(b.at)).toBe(i); }
}

describe("Who takes which character?", () => {
  const typed = ["4", "4 12", "  4   12 ", "2.5 3", "12.5", "abc 5", "12kg", "4,5", "-3 +7", "- 3", "-", ".", ".5", "5.", "1e3", "1e", "2e+x", "007 8", "99999999999 1", "-99999999999", "9e999", "1.2.3", "", "   ", "a b", "4x9", "+.e", "-.5-2", "1234567 1", "0x10"].map((t) => t + "\n");
  for (const a of ["int", "double", "std::string", "char"] as Kind[]) it(`${a} first, then every type`, async () => {
    for (const b of ["int", "double", "std::string", "char"] as Kind[]) await same([a, b], typed, [firstValue(a), firstValue(b)]);
  }, 120_000);
  it("reaches every goal", () => {
    expect(inputGoals(["int", "int"], "4")).toEqual([]);
    expect(inputGoals(["int", "int"], "4 12")).toEqual(["both"]);
    expect(inputGoals(["int", "double"], "12.5")).toEqual(["both", "glue", "point"]);
    expect(inputGoals(["int", "int"], "abc 5")).toEqual(["fail"]);
  });
});

describe("Where does the note go?", () => {
  it("reads like the three real lines", async () => {
    const inputs = [["4", "Door is slow"], ["4 ", "  Door  is slow "], ["4 kg", "Door"], ["4", ""], ["x", "Door"], ["", "5"], ["  4", "a"], ["4x", "b c"]].map(([a, b]) => `${a}\n${b}\n`);
    for (const w of ["std::string", "line", "ws line"] as Way[]) await same(["int", w], inputs, ["0", ""]);
  }, 60_000);
  it("reaches every goal", () => {
    expect(lineGoals("std::string", "4", "Door is slow")).toEqual(["word"]);
    expect(lineGoals("line", "4", "Door is slow")).toEqual(["empty"]);
    expect(lineGoals("ws line", "4", "Door is slow")).toEqual(["full"]);
    expect(lineGoals("line", "4 kg", "Door is slow")).toEqual(["kg"]);
    expect(lineGoals("ws line", "4", "")).toEqual(["wait"]);
  });
});

it.each([
  ["text-after-cin", 'int n = 0;\nstd::cin >> "Guests? " >> n;'], ["text-after-cin", 'int n = 0;\nstd::cin >> n >> "\\n";'],
  ["getline-order", "std::string note;\nstd::getline(note, std::cin);"], ["getline-order", "int n = 0;\nstd::getline(std::cin, n);"],
])("the mistake %s is explained", async (mistake, body) => {
  const r = await runner.run({ language: "cpp", stdin: "", code: `#include <iostream>\n#include <string>\nint main() {\n${body}\n}` });
  expect(explainRun(r)[0].mistake).toBe(mistake);
}, 60_000);
