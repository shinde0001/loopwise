import { execFileSync, spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { act, alignUp, ARENA_BYTES, ARENA_START, CACHE_SIZES, FUNCS, heapClean, KINDS, PATTERNS, place, SETTINGS, simulate, SNIPPETS, STACK_SLOTS, STACK_START, UB_RESULTS, ubKey, ubProgram, usedSlots, wasted, type Act, type Kind, type Stack } from "@/components/lesson/inside";
import { runner } from "@/lib/runner";

const play = (acts: Act[]) => acts.reduce<{ s: Stack; evs: string[] }>((r, a) => { const x = act(r.s, a); return { s: x.s, evs: [...r.evs, x.ev] }; }, { s: STACK_START, evs: [] });

describe("stack and heap model", () => {
  it("refuses a frame that does not fit, and never goes over the limit", () => {
    const r = play(Array.from({ length: 10 }, () => ({ t: "call", fn: 2 }) as Act));
    expect(r.evs.filter((e) => e === "overflow").length).toBeGreaterThan(0);
    expect(usedSlots(r.s)).toBeLessThanOrEqual(STACK_SLOTS);
    expect(FUNCS.map((f) => f.size)).toEqual([1, 2, 3]);
  });
  it("a block whose only address leaves with its frame is lost", () => {
    const r = play([{ t: "call", fn: 1 }, { t: "malloc" }, { t: "ret" }]);
    expect(r.evs[2]).toBe("leak");
    expect(r.s.lost).toEqual([1]);
    expect(heapClean(r.s)).toBe(false);
  });
  it("handing the address down keeps the block, and free then cleans up", () => {
    const r = play([{ t: "call", fn: 0 }, { t: "malloc" }, { t: "hand" }, { t: "ret" }]);
    expect(r.evs[3]).toBe("kept");
    const c = play([{ t: "malloc" }, { t: "free" }]);
    expect(heapClean(c.s)).toBe(true);
  });
  it("main cannot return, and the heap has five places", () => {
    expect(play([{ t: "ret" }]).evs).toEqual(["nothing"]);
    expect(play(Array.from({ length: 6 }, () => ({ t: "malloc" }) as Act)).evs.at(-1)).toBe("refused");
  });
});

describe("arena model against a real arena", () => {
  const run = (code: string) => runner.run({ language: "c", code, stdin: "" });
  it("alignUp and place give the offsets of a real bump allocator", async () => {
    const kinds = Object.keys(KINDS) as Kind[];
    // Every sequence of up to three requests.
    const seqs: Kind[][] = [];
    for (const a of kinds) { seqs.push([a]); for (const b of kinds) { seqs.push([a, b]); for (const c of kinds) seqs.push([a, b, c]); } }
    const expected = seqs.map((q) => { let a = ARENA_START; const at: string[] = []; for (const k of q) { const n = place(a, k); if (n) a = n; at.push(n ? String(n.placed.at(-1)!.at) : "N"); } return at.join(" "); });
    const calls = seqs.map((q) => `{ Arena a = { 0 }; ${q.map((k) => `show(&a, ${KINDS[k].size}, ${KINDS[k].align});`).join(" ")} printf("\\n"); }`).join("\n");
    const code = `#include <stdio.h>\n#include <stddef.h>\ntypedef struct { size_t used; } Arena;
static size_t align_up(size_t n, size_t a) { return (n + a - 1) & ~(a - 1); }
static void show(Arena *a, size_t size, size_t align) {
    size_t at = align_up(a->used, align);
    if (at + size > ${ARENA_BYTES}) { printf("N "); return; }
    a->used = at + size; printf("%zu ", at);
}
int main(void) {\n${calls}\nreturn 0;\n}`;
    const r = await run(code);
    expect(r.stdout.trim().split("\n").map((l) => l.trim())).toEqual(expected);
    expect([1, 5, 8, 9].map((n) => alignUp(n, 4))).toEqual([4, 8, 8, 12]);
    expect(wasted(place(place(ARENA_START, "char")!, "double")!)).toBe(7);
  }, 60_000);
});

describe("cache model against a real direct-mapped cache", () => {
  it("counts the same misses", async () => {
    const calls = PATTERNS.flatMap((p) => CACHE_SIZES.map((n) => `${PATTERNS.indexOf(p)} ${n}`));
    const code = `#include <stdio.h>
int index_of(int p, int k) {
    if (p == 0) return k;
    if (p == 1) return (k % 16) * 16 + k / 16;
    return (k * 37) % 256;
}
int main(void) {
    int cases[][2] = { ${calls.map((c) => `{ ${c.replace(" ", ", ")} }`).join(", ")} };
    for (int c = 0; c < ${calls.length}; c++) {
        int slot[16];
        for (int i = 0; i < 16; i++) slot[i] = -1;
        int misses = 0;
        for (int k = 0; k < 256; k++) {
            int line = index_of(cases[c][0], k) * 4 / 64;
            if (slot[line % cases[c][1]] != line) misses++;
            slot[line % cases[c][1]] = line;
        }
        printf("%d\\n", misses);
    }
    return 0;
}`;
    const r = await runner.run({ language: "c", code, stdin: "" });
    expect(r.stdout.trim().split("\n").map(Number)).toEqual(PATTERNS.flatMap((p) => CACHE_SIZES.map((n) => simulate(p, n).misses)));
    expect(simulate("rows", 4).misses).toBe(16);
    expect(simulate("columns", 8).misses).toBe(256);
    expect(simulate("columns", 16).misses).toBe(16);
  }, 60_000);
});

describe("undefined behaviour lab", () => {
  it("shows what the real gcc prints", () => {
    const dir = mkdtempSync(path.join(tmpdir(), "ub-"));
    try {
      for (let s = 0; s < SNIPPETS.length; s++) for (let i = 0; i < 2; i++) for (let k = 0; k < SETTINGS.length; k++) {
        writeFileSync(path.join(dir, "bank.c"), ubProgram(s, SNIPPETS[s].inputs[i]));
        execFileSync("gcc", ["-std=c17", ...SETTINGS[k].flags, "-Wall", "-Wextra", "bank.c", "-o", "bank"], { cwd: dir });
        const r = spawnSync("./bank", { cwd: dir, encoding: "utf8" });
        expect(UB_RESULTS[ubKey(s, i, k)]).toBe((r.stderr + r.stdout).trimEnd());
      }
    } finally { rmSync(dir, { recursive: true, force: true }); }
  }, 60_000);
});
