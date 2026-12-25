import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { expect, it } from "vitest";
import {
  calmBuggy, calmRight, caseName, caught, CONCEPT_HEADER, CONCEPT_NAMES, CONCEPT_TYPES, conceptAnswer, fee, FEE_CASES, FEE_VERSIONS, type FeeVersion, NIGHT, RECENT_CALLS, RECENT_TYPES,
  type RecentCall, recentProgram, recentResult, type RecentType, shrink, stencil, STENCIL_NAMED, STENCIL_VALUES, stencilProgram, UB_MISTAKES, UB_TOOLS, type UbMistake, ubProgram, ubReport, type UbTools, WRONG_VERSIONS,
} from "@/components/lesson/cppilasting";
import { runner } from "@/lib/runner";

const run = (code: string, stdin = "") => runner.run({ language: "cpp", stdin, code });
async function inTurns<T>(items: T[], work: (x: T) => Promise<void>, at = 4) {
  for (let i = 0; i < items.length; i += at) await Promise.all(items.slice(i, i + at).map(work));
}

it("finds T, refuses and prints like the compiler, for all 144 calls of bigger", async () => {
  const all = STENCIL_VALUES.flatMap((a) => STENCIL_VALUES.flatMap((b) => STENCIL_NAMED.map((named) => ({ a: a.code, b: b.code, named }))));
  await inTurns(all, async (s) => {
    const mine = stencil(s), r = await run(stencilProgram(s));
    if (mine.ok) expect(r, JSON.stringify(s)).toMatchObject({ status: "ok", stdout: `${mine.out}\n` });
    else expect(r.status, JSON.stringify(s)).toBe("compile_error");
  });
}, 600_000);

it("refuses Recent<Car> exactly when a called member needs < or +", async () => {
  const subsets = [0, 1, 2, 3, 4, 5, 6, 7].map((m) => RECENT_CALLS.filter((_, i) => m & (1 << i)) as RecentCall[]);
  const all = (Object.keys(RECENT_TYPES) as RecentType[]).flatMap((type) => subsets.map((calls) => ({ type, calls })));
  await inTurns(all, async (c) => {
    const mine = recentResult(c), r = await run(recentProgram(c));
    if (mine.refused) expect(r.status, JSON.stringify(c)).toBe("compile_error");
    else expect(r, JSON.stringify(c)).toMatchObject({ status: "ok", stdout: `${mine.out}\n`, diagnostics: [] });
  });
}, 300_000);

it("answers every concept for every type as the compiler does", async () => {
  const pairs = CONCEPT_NAMES.flatMap((c) => CONCEPT_TYPES.map((t) => [c, t] as const));
  const r = await run(`${CONCEPT_HEADER}\nint main() {\n${pairs.map(([c, t]) => `    std::cout << ${c}<${t}> << "\\n";`).join("\n")}\n    return 0;\n}`);
  expect(r.status).toBe("ok");
  expect(r.stdout.trim().split("\n")).toEqual(pairs.map(([c, t]) => (conceptAnswer(c, t) ? "1" : "0")));
}, 60_000);

it("computes every fee of every version as the compiled C++ does, and three tests catch all", async () => {
  for (const v of Object.keys(FEE_VERSIONS) as FeeVersion[]) {
    const main = FEE_CASES.map((c) => `    try {\n        std::cout << fee(${c.age}, ${c.evening}) << "\\n";\n    } catch (const std::invalid_argument&) {\n        std::cout << "refused\\n";\n    }`).join("\n");
    const r = await run(`#include <iostream>\n#include <stdexcept>\n\nint fee(int age, bool evening) {\n${FEE_VERSIONS[v].code}\n}\n\nint main() {\n${main}\n    return 0;\n}`);
    expect(r.status, v).toBe("ok");
    expect(r.stdout.trim().split("\n"), v).toEqual(FEE_CASES.map((c) => String(fee(v, c))));
  }
  const pick = (age: number, evening: boolean) => FEE_CASES.find((c) => c.age === age && c.evening === evening)!;
  expect(caught([pick(6, true), pick(16, true), pick(-1, false)])).toEqual(WRONG_VERSIONS);
  expect(caught([pick(3, false)])).toEqual([]);
  expect(caseName(pick(16, false))).toBe("fee(16, day)");
}, 120_000);

it("knows what the buggy and the right longest_calm give, and how the night shrinks", async () => {
  const nights = [NIGHT, [], [10], [10, 50], [50, 10, 20], ...Array.from({ length: 40 }, (_, i) => Array.from({ length: (i % 9) + 1 }, (_, j) => ((i * 37 + j * 23) % 70)))];
  const fn = (name: string, body: string) => `int ${name}(const std::vector<int>& wind) {\n    int best = 0;\n    int run = 0;\n    for (int w : wind) {\n${body}\n    }\n    return best;\n}\n`;
  const code = `#include <iostream>\n#include <sstream>\n#include <string>\n#include <vector>\n\n${fn("buggy", "        if (w < 40) {\n            run++;\n        } else {\n            if (run > best) {\n                best = run;\n            }\n            run = 0;\n        }")}${fn("right", "        if (w < 40) {\n            run++;\n        } else {\n            run = 0;\n        }\n        if (run > best) {\n            best = run;\n        }")}
int main() {\n    std::string line;\n    while (std::getline(std::cin, line)) {\n        std::istringstream in(line);\n        std::vector<int> wind;\n        int w = 0;\n        while (in >> w) {\n            wind.push_back(w);\n        }\n        std::cout << buggy(wind) << " " << right(wind) << "\\n";\n    }\n    return 0;\n}\n`;
  const r = await run(code, nights.map((n) => n.join(" ")).join("\n") + "\n");
  expect(r.status).toBe("ok");
  expect(r.stdout.trim().split("\n")).toEqual(nights.map((n) => `${calmBuggy(n)} ${calmRight(n)}`));
  expect(shrink(NIGHT, "first")).toHaveLength(8);
  expect(shrink([1, 2, 3], "second")).toEqual([2, 3]);
  expect(calmBuggy([10])).not.toBe(calmRight([10]));
}, 60_000);

it("reports each mistake with the same tool as g++ with these sanitizers", () => {
  const dir = mkdtempSync(path.join(tmpdir(), "ub-"));
  try {
    for (const m of Object.keys(UB_MISTAKES) as UbMistake[]) for (const t of Object.keys(UB_TOOLS) as UbTools[]) {
      const src = path.join(dir, `${m}.cpp`), out = path.join(dir, `${m}-${t}`);
      writeFileSync(src, ubProgram(m));
      const flags = UB_TOOLS[t].length ? [`-fsanitize=${UB_TOOLS[t].join(",")}`] : [];
      const c = spawnSync("g++", ["-std=c++20", "-O0", "-g", ...flags, src, "-o", out], { encoding: "utf8" });
      expect(c.status, c.stderr).toBe(0);
      const e = spawnSync(out, [], { encoding: "utf8", env: { ...process.env, ASAN_OPTIONS: "detect_leaks=0" } }).stderr;
      const real = /runtime error/.test(e) ? "ubsan" : /AddressSanitizer: (FPE|SEGV)/.test(e) ? "crash" : /AddressSanitizer/.test(e) ? "asan" : m === "at" ? "defined" : "silent";
      expect(real, `${m} with ${t}`).toBe(ubReport(m, t));
    }
  } finally { rmSync(dir, { recursive: true }); }
}, 180_000);
