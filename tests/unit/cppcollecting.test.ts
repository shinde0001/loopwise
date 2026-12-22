import { expect, it } from "vitest";
import { BODIES, braces, GUESTS, gridAsk, HEADS, JOBS, judgeHead, PARAMS, rangeFor, RETURNS, TOOL_GOALS, TOOL_START, TOOLS, applyTool, VECTOR_LINES, vectorLine } from "@/components/lesson/cppcollecting";
import { runner } from "@/lib/runner";

const head = "#include <algorithm>\n#include <functional>\n#include <iostream>\n#include <vector>\nvoid show(const std::vector<int>& v) { for (int x : v) { std::cout << x << ' '; } std::cout << '|'; }\n";
const run = (body: string, before = "") => runner.run({ language: "cpp", stdin: "", code: `${head}${before}int main() {\n${body}\nreturn 0;\n}\n` });
const shown = (v: readonly number[]) => v.map((x) => `${x} `).join("") + "|";
const lists = [[540, 320, 610], [75], [], [1, 2, 3, 4]];

it("every line of the vector lab does what real C++ does", async () => {
  let body = "", mine = "";
  for (const list of lists) for (let i = 0; i < VECTOR_LINES.length; i++) {
    const r = vectorLine(list, i);
    if (r.problem) continue;
    body += `{ std::vector<int> loads = ${braces(list)}; ${VECTOR_LINES[i]} std::cout << ';'; show(loads); }\n`;
    mine += `${r.prints};${shown(r.list)}`;
  }
  expect((await run(body)).stdout).toBe(mine);
  expect(vectorLine([], 1).problem).toBe("undefined");
  expect(vectorLine([1, 2], 5).problem).toBe("exception");
  const stop = await run(`std::vector<int> loads = { 1, 2 }; ${VECTOR_LINES[5]}`);
  expect(stop.status).toBe("runtime_error");
  expect(stop.stderr).toContain("out_of_range");
}, 60_000);

it("range for changes the vector only through a reference", async () => {
  for (let h = 0; h < HEADS.length; h++) for (let b = 0; b < BODIES.length; b++) {
    const mine = rangeFor([540, 320], h, b);
    const real = await run(`std::vector<int> loads = { 540, 320 };\nfor (${HEADS[h]} : loads) { ${BODIES[b]} }\nstd::cout << '|'; show(loads);`);
    expect(real.status === "compile_error", `${h} ${b}`).toBe(!mine.compiles);
    if (mine.compiles) expect(real.stdout).toBe(`${mine.prints && mine.prints + " "}|${shown(mine.after)}`);
  }
}, 90_000);

it("function heads are judged as the compiler and the program judge them", async () => {
  for (let j = 0; j < JOBS.length; j++) for (let p = 0; p < PARAMS.length; p++) {
    const { name, ret, body } = JOBS[j], fit = judgeHead(j, ret, p);
    const print = name === "heavy" ? "show(heavy(loads));" : ret ? `std::cout << ${name}(loads) << '|';` : `${name}(loads);`;
    const real = await run(`std::vector<int> loads = { 540, 320, 610 };\n${print}\nshow(loads);`, `${RETURNS[ret]} ${name}(${PARAMS[p]}) {\n${body}\n}\n`);
    expect(real.status === "compile_error", `${name} ${p}`).toBe(fit === "refused");
    if (fit === "refused") continue;
    const kept = shown([540, 320, 610]), changed = fit === "lost" ? kept : name === "addRide" ? shown([540, 320, 610, 75]) : shown([540, 320]);
    expect(real.stdout).toBe({ total: `1470|${kept}`, heavy: `540 610 |${kept}`, addRide: changed, dropLast: `610|${changed}` }[name]);
  }
  JOBS.forEach((x, j) => expect([0, 1, 2].filter((r) => judgeHead(j, r, 1) === "return")).toEqual([0, 1, 2].filter((r) => r !== x.ret)));
}, 120_000);

it("the tools sort and turn like the real ones, and every goal can be reached", async () => {
  let body = "", mine = "";
  for (const list of [TOOL_START, [3, 1, 2], [5]]) for (let t = 0; t < TOOLS.length; t++) {
    body += `{ std::vector<int> loads = ${braces(list)}; ${TOOLS[t]} show(loads); }\n`;
    mine += shown(applyTool(list, t));
  }
  expect((await run(body)).stdout).toBe(mine);
  const seen = new Set<string>();
  let now: number[][] = [TOOL_START];
  for (let depth = 0; depth < 4; depth++) now = now.flatMap((l) => (l.length ? TOOLS.map((_, t) => applyTool(l, t)) : [])).filter((l) => !seen.has(l.join()) && !!seen.add(l.join()));
  for (const [id] of TOOL_GOALS) expect(seen.has(id), id).toBe(true);
}, 60_000);

it("the table is read row first, then column", async () => {
  const table = `std::vector<std::vector<int>> guests = { ${GUESTS.map((r) => braces(r)).join(", ")} };\n`;
  const real = await run(`${table}
for (std::size_t r = 0; r < guests.size(); r++) { for (std::size_t c = 0; c < guests[r].size(); c++) { std::cout << guests.at(r).at(c) << ' '; } }
for (std::size_t r = 0; r < 3; r++) { int sum = 0; for (int n : guests.at(r)) { sum += n; } std::cout << sum << ' '; }
for (std::size_t c = 0; c < 4; c++) { int sum = 0; for (const auto& row : guests) { sum += row.at(c); } std::cout << sum << ' '; }`);
  const mine = [...GUESTS.flatMap((row, r) => row.map((_, c) => gridAsk("cell", r, c)!.sum)), ...[0, 1, 2].map((r) => gridAsk("row", r, 0)!.sum), ...[0, 1, 2, 3].map((c) => gridAsk("column", 0, c)!.sum)];
  expect(real.stdout.trim()).toBe(mine.join(" "));
  expect(gridAsk("cell", 3, 0)).toBeNull();
  expect(gridAsk("cell", 0, 4)).toBeNull();
  // The goals of the lab have exactly one answer each.
  expect([0, 1, 2].filter((r) => gridAsk("row", r, 0)!.sum === 88)).toEqual([1]);
  expect([0, 1, 2, 3].map((c) => gridAsk("column", 0, c)!.sum)).toEqual([30, 87, 99, 34]);
}, 60_000);
