import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { expect, it } from "vitest";
import { BUCKET_COUNTS, BUCKET_KEYS, fillBuckets, growth, foldResult, type FoldSetup, foldSource, heapPop, heapPush, type ReadGives, SENSOR_RULES, sensorStruct, sensorVerdict, INSTANCE_LINES, TRAIT_ANSWERS, TRAIT_QUESTIONS, TRAIT_STRUCTS, TRAIT_TYPES, instanceProgram, instancesOf, isHeap, routeLines, routeSteps, TREE_ORDERS, treeHeight, treeOf, treePath } from "@/components/lesson/cppaspeed";
import { runner } from "@/lib/runner";

const run = (code: string, stdin = "") => runner.run({ language: "cpp", stdin, code });

it("the growth lab counts like the loops of the lesson", async () => {
  const sizes = [1, 2, 3, 10, 64, 100, 1000, 4097];
  const r = await run(`#include <iostream>
int main() {
    for (long long n : {${sizes.join(", ")}}) {
        long long one = 0, halving = 0, pairs = 0;
        for (long long i = 0; i < n; ++i) ++one;
        for (long long left = n; left > 1; left /= 2) ++halving;
        for (long long i = 0; i < n; ++i) for (long long j = i + 1; j < n; ++j) ++pairs;
        std::cout << one << " " << halving << " " << pairs << "\\n";
    }
}`);
  expect(r.status).toBe("ok");
  expect(r.stdout).toBe(sizes.map((n) => { const g = growth(n); return `${g.one} ${g.halving} ${g.pairs}\n`; }).join(""));
  expect(growth(2 ** 30).halving).toBe(30n);
  expect(growth(100_000).pairs > 1_000_000_000n && growth(10_000).pairs < 1_000_000_000n).toBe(true);
}, 60_000);

it("the bucket lab places the bookings like a C++ table with vectors", async () => {
  const r = await run(`#include <iostream>
#include <vector>
int main() {
    for (std::size_t count : {${BUCKET_COUNTS.join(", ")}}) {
        for (int bad = 0; bad < 2; ++bad) {
            std::vector<std::vector<int>> buckets(count);
            for (int b : {${BUCKET_KEYS.join(", ")}}) buckets[(bad ? 7 : b) % count].push_back(b);
            for (const auto& bucket : buckets) { for (int b : bucket) std::cout << b << ","; std::cout << ";"; }
            std::cout << "\\n";
        }
    }
}`);
  expect(r.status).toBe("ok");
  const mine = BUCKET_COUNTS.flatMap((c) => (["rest", "seven"] as const).map((rule) => fillBuckets(BUCKET_KEYS, rule, c).map((b) => b.map((x) => `${x},`).join("") + ";").join("") + "\n")).join("");
  expect(r.stdout).toBe(mine);
  expect(Math.max(...fillBuckets(BUCKET_KEYS, "rest", 16).map((b) => b.length))).toBe(1);
  expect(Math.max(...fillBuckets(BUCKET_KEYS, "rest", 8).map((b) => b.length))).toBe(2);
}, 60_000);

it("the tree lab builds the same tree as the own tree of the lesson", async () => {
  const finds = [20, 35, 50, 60, 80];
  const orders = Object.values(TREE_ORDERS);
  const r = await run(`#include <algorithm>
#include <iostream>
#include <memory>
#include <vector>
struct Node { int key = 0; std::unique_ptr<Node> smaller, larger; };
void insert(std::unique_ptr<Node>& p, int k) {
    if (!p) { p = std::make_unique<Node>(); p->key = k; }
    else if (k < p->key) insert(p->smaller, k);
    else if (k > p->key) insert(p->larger, k);
}
int height(const Node* n) { return n ? 1 + std::max(height(n->smaller.get()), height(n->larger.get())) : 0; }
int main() {
    std::vector<std::vector<int>> orders = {${orders.map((o) => `{${o.join(", ")}}`).join(", ")}};
    for (const auto& o : orders) {
        std::unique_ptr<Node> root;
        for (int k : o) insert(root, k);
        std::cout << height(root.get());
        for (int f : {${finds.join(", ")}}) {
            int looks = 0; bool found = false;
            for (const Node* n = root.get(); n; n = f < n->key ? n->smaller.get() : n->larger.get()) { ++looks; if (n->key == f) { found = true; break; } }
            std::cout << " " << looks << (found ? "y" : "n");
        }
        std::cout << "\\n";
    }
}`);
  expect(r.status).toBe("ok");
  expect(r.stdout).toBe(orders.map((o) => { const t = treeOf(o); return `${treeHeight(t)}${finds.map((f) => { const p = treePath(t, f); return ` ${p.path.length}${p.found ? "y" : "n"}`; }).join("")}\n`; }).join(""));
  expect(treeHeight(treeOf(TREE_ORDERS.mixed))).toBe(3);
  expect(treeHeight(treeOf(TREE_ORDERS.sorted))).toBe(7);
}, 60_000);

it("the heap lab pushes like push_heap and pops in the order of std::priority_queue", async () => {
  const pushes = [8, 5, 7, 1, 3, 9, 12, 2, 6, 4];
  const r = await run(`#include <algorithm>
#include <iostream>
#include <queue>
#include <vector>
int main() {
    std::vector<int> h;
    std::priority_queue<int> q;
    for (int x : {${pushes.join(", ")}}) {
        h.push_back(x);
        std::push_heap(h.begin(), h.end());
        q.push(x);
        for (int y : h) std::cout << y << " ";
        std::cout << "\\n";
    }
    while (!q.empty()) { std::cout << q.top() << ","; q.pop(); }
    std::cout << "\\n";
}`);
  expect(r.status).toBe("ok");
  let h: number[] = [];
  let mine = "";
  for (const x of pushes) { h = heapPush(h, x).heap; mine += h.map((y) => `${y} `).join("") + "\n"; expect(isHeap(h)).toBe(true); }
  const tops: number[] = [];
  while (h.length) { const p = heapPop(h); tops.push(p.top!); h = p.heap; expect(isHeap(h)).toBe(true); }
  expect(r.stdout).toBe(mine + tops.map((t) => `${t},`).join("") + "\n");
  expect(heapPush([8, 5, 7, 1, 3], 9)).toEqual({ heap: [9, 5, 8, 1, 3, 7], swaps: 2 });
}, 60_000);

it("the route lab takes the same steps as the demo of the lesson, from every start", async () => {
  const demo = readFileSync("content/cpp/advanced/graphs-and-paths/demos/updates.cpp", "utf8");
  for (let start = 0; start < 5; start++) {
    const code = demo.replace("best[0] = 0;", `best[${start}] = 0;`).replace("next.push({0, 0});", `next.push({0, ${start}});`);
    const r = await run(code);
    expect(r.status).toBe("ok");
    expect(r.stdout).toBe(routeLines(routeSteps(start)));
  }
  expect(routeSteps(4).at(-1)!.best[0]).toBe(22);
}, 120_000);

it("the instance lab names the classes and functions that g++ really makes", () => {
  const dir = mkdtempSync(path.join(tmpdir(), "inst-"));
  try {
    const all = INSTANCE_LINES.map((l) => l.id);
    for (const chosen of [all, ["wind", "gate", "lake"], ["snow", "door"], ["heat", "rain", "speed"]] as (typeof all)[]) {
      writeFileSync(path.join(dir, "m.cpp"), instanceProgram(chosen));
      const c = spawnSync("g++", ["-std=c++20", "-Wall", "-Wextra", "-Werror", "-O0", "-c", "m.cpp", "-o", "m.o"], { cwd: dir, encoding: "utf8" });
      expect(c.status, c.stderr).toBe(0);
      const nm = spawnSync("nm", ["-C", "m.o"], { cwd: dir, encoding: "utf8" }).stdout;
      const real = new Set([...nm.matchAll(/History<(\w+), (\d+)ul>::add/g)].map((m) => `History<${m[1]}, ${m[2]}>`));
      for (const t of ["int", "double"]) if (nm.includes(`to_text<${t}>(${t})`)) real.add(`to_text<${t}>`);
      // A full specialization is an ordinary function: g++ always compiles it, so it counts only where it is called.
      expect(nm).toContain("to_text<bool>(bool)");
      if (chosen.includes("door")) real.add("to_text<bool>");
      expect([...real].sort()).toEqual(instancesOf(chosen).map((m) => m.split(",")[0].startsWith("to_text") ? m.split(",")[0] : m).sort());
    }
  } finally { rmSync(dir, { recursive: true, force: true }); }
}, 60_000);

it("the concept lab says what the compiler says about every probe", async () => {
  const shapes = (["int", "double", "std::string", "none"] as ReadGives[]).flatMap((read) => [false, true].flatMap((name) => [false, true].map((offset) => ({ read, name, offset }))));
  const code = `#include <concepts>
#include <iostream>
#include <string>
${SENSOR_RULES}
template <Sensor S> const char* report(const S&) { return "plain"; }
template <Calibrated S> const char* report(const S&) { return "calibrated"; }
${shapes.map((sh, i) => sensorStruct(sh).replace("struct Probe", `struct Probe${i}`)).join("\n")}
template <typename P> void show() {
    std::cout << Sensor<P> << Calibrated<P> << " ";
    if constexpr (Sensor<P>) std::cout << report(P{}); else std::cout << "none";
    std::cout << "\\n";
}
int main() {
${shapes.map((_, i) => `    show<Probe${i}>();`).join("\n")}
}`;
  const r = await run(code);
  expect(r.status, JSON.stringify(r.diagnostics)).toBe("ok");
  expect(r.stdout).toBe(shapes.map((sh) => { const v = sensorVerdict(sh); return `${+v.sensor}${+v.calibrated} ${v.report}\n`; }).join(""));
}, 60_000);

it("the fold lab writes and computes folds like g++", async () => {
  const cases: FoldSetup[] = [];
  for (const op of ["+", "-", "&&"] as const) for (const side of ["right", "left"] as const) for (const start of [false, true]) for (const values of [[], [10], [10, 3, 2], [3, 0, 2]]) cases.push({ op, side, start, values });
  const good = cases.filter((c) => foldResult(c).value !== null), bad = cases.filter((c) => foldResult(c).value === null);
  const r = await run(`#include <iostream>
${good.map((c, i) => `template <typename... V> int f${i}(V... v) { return ${foldSource(c)}; }`).join("\n")}
int main() {
${good.map((c, i) => `    std::cout << f${i}(${c.values.join(", ")}) << "\\n";`).join("\n")}
}`);
  expect(r.status, JSON.stringify(r.diagnostics)).toBe("ok");
  expect(r.stdout).toBe(good.map((c) => `${foldResult(c).value}\n`).join(""));
  expect(bad.every((c) => c.values.length === 0 && !c.start && c.op !== "&&")).toBe(true);
  for (const c of bad.slice(0, 2)) {
    const e = await run(`template <typename... V> int f(V... v) { return ${foldSource(c)}; }\nint main() { return f(); }`);
    expect(e.status).toBe("compile_error");
    expect(e.diagnostics.map((d) => d.message).join(" ")).toContain(foldResult(c).text.replace("error: ", ""));
  }
  expect(foldResult({ op: "-", side: "right", start: false, values: [10, 3, 2] }).text).toBe("10 - (3 - 2)");
}, 120_000);

it("the trait lab gives the answers of g++", async () => {
  const ask = (q: string, t: string) => q.includes("<T, int>") ? `std::is_same_v<${t}, int>` : `${q}<${t}>`;
  const r = await run(`#include <iostream>
#include <string>
#include <type_traits>
${TRAIT_STRUCTS}
int main() {
${TRAIT_TYPES.map((t) => `    std::cout ${TRAIT_QUESTIONS.map((q) => `<< ${ask(q, t)}`).join(" ")} << "\\n";`).join("\n")}
}`);
  expect(r.status, JSON.stringify(r.diagnostics)).toBe("ok");
  expect(r.stdout).toBe(TRAIT_TYPES.map((t) => TRAIT_ANSWERS[t].map(Number).join("") + "\n").join(""));
}, 60_000);
