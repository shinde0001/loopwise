import { describe, expect, it } from "vitest";
import { addMany, addOne, HEAP_ORDERS, HEAP_START, heapStep, LEFTOVER, lost, NO_ROOM, reserved, STRATEGIES, type Heap, type HeapError } from "@/components/lesson/allocating";
import { explainRun } from "@/lib/diagnostics/explain";
import { runner } from "@/lib/runner";

const growC = `#include <stdio.h>
#include <stdlib.h>
int main(void) {
    int n = 0, doubling = 0, size = 0, capacity = 0, grows = 0;
    long copies = 0;
    int *items = NULL;
    scanf("%d %d", &n, &doubling);
    for (int i = 0; i < n; i++) {
        if (size == capacity) {
            int bigger = doubling ? (capacity == 0 ? 1 : capacity * 2) : capacity + 1;
            int *grown = realloc(items, bigger * sizeof *grown);
            if (grown == NULL) { free(items); return 1; }
            copies += size; grows++;
            items = grown; capacity = bigger;
        }
        items[size] = i;
        size++;
    }
    for (int i = 0; i < size; i++) if (items[i] != i) return 2;
    printf("%d %d %d %ld", size, capacity, grows, copies);
    free(items);
    return 0;
}`;

it("the growing lab counts like a real program that grows with realloc", async () => {
  const sizes = [0, 1, 2, 3, 5, 8, 9, 100, 1000, 1025];
  const ways = sizes.flatMap((n) => STRATEGIES.map((s) => [n, s] as const));
  const r = await runner.runMany("c", growC, ways.map(([n, s]) => `${n} ${s === "double" ? 1 : 0}`));
  r.forEach((x, i) => {
    const [n, s] = ways[i], g = addMany(NO_ROOM, s, n);
    expect(x.stdout).toBe(`${g.size} ${g.capacity} ${g.grows} ${g.copies}`);
  });
  expect(addMany(NO_ROOM, "double", 1000).grows).toBe(11);
  expect(addMany(NO_ROOM, "plus-one", 1000).copies).toBe(499500);
  expect(addOne({ size: 3, capacity: 4, grows: 3, copies: 3 }, "double")).toEqual({ size: 4, capacity: 4, grows: 3, copies: 3 });
}, 60_000);

const heapC = `#include <stdio.h>
#include <stdlib.h>
int main(void) {
    int *p = NULL;
    int *q = NULL;
    int o = 0;
    while (scanf("%d", &o) == 1) {
        switch (o) {
        case 0: p = malloc(sizeof *p); break;
        case 1: q = p; break;
        case 2: *p = 7; break;
        case 3: printf("%d", *q); break;
        case 4: free(p); break;
        case 5: free(q); break;
        case 6: p = NULL; break;
        }
    }
    return 0;
}`;

describe("the heap lab", () => {
  it("fails and prints exactly like the real program under the guard", async () => {
    const k = HEAP_ORDERS.length;
    const ways: number[][] = [];
    for (let len = 1; len <= 4; len++) for (let x = 0; x < k ** len; x++) ways.push(Array.from({ length: len }, (_, i) => Math.floor(x / k ** i) % k));
    // Long sequences are only worth running when they begin with malloc.
    const chosen = ways.filter((w) => w.length < 4 || w[0] === 0);
    const r = await runner.runMany("c", heapC, chosen.map((w) => w.join(" ")));
    const kinds: Record<HeapError, RegExp> = { "use-after-free": /heap-use-after-free/, "double-free": /double-free/, "null-pointer": /null pointer/ };
    r.forEach((x, i) => {
      let h: Heap = HEAP_START, error: HeapError | undefined;
      for (const o of chosen[i]) { const s = heapStep(h, HEAP_ORDERS[o]); h = s.heap; if ((error = s.error)) break; }
      const say = `${chosen[i].map((o) => HEAP_ORDERS[o]).join(" ")}: ${x.status} ${x.stderr}`;
      if (error) {
        expect(x.status, say).toBe("runtime_error");
        expect(x.stderr, say).toMatch(kinds[error]);
      } else expect(x.status, say).toBe("ok");
      expect(x.stdout, say).toBe(h.out);
    });
  }, 300_000);

  it("counts reserved and lost blocks", () => {
    const run = (os: number[]) => os.reduce((h, o) => heapStep(h, HEAP_ORDERS[o]).heap, HEAP_START);
    expect(reserved(run([0, 0]))).toBe(2);
    expect(lost(run([0, 0]))).toBe(1);
    expect(lost(run([0, 1, 0]))).toBe(0);
    expect(lost(run([0, 6]))).toBe(1);
    expect(reserved(run([0, 4, 6, 4]))).toBe(0);
    expect(run([0, 1, 3]).out).toBe(String(LEFTOVER));
  });
});

describe("messages for this module", () => {
  const body = (s: string) => `#include <stdio.h>\n#include <stdlib.h>\nint main(void) {\n${s}\nreturn 0;\n}`;
  const cases: [string, string][] = [
    ["use-after-free", "int *p = malloc(sizeof *p);\nif (p == NULL) return 1;\n*p = 1;\nfree(p);\nprintf(\"%d\", *p);"],
    ["double-free", "int *p = malloc(sizeof *p);\nfree(p);\nfree(p);"],
    ["bad-free", "int a[3] = {1, 2, 3};\nint *p = a;\nfree(p);"],
    ["bad-free", "int *p = malloc(3 * sizeof *p);\nif (p == NULL) return 1;\nfree(p + 1);"],
    ["out-of-bounds", "int *p = malloc(3 * sizeof *p);\nif (p == NULL) return 1;\np[3] = 1;\nfree(p);"],
  ];
  for (const [mistake, code] of cases) it(mistake, async () => {
    const r = await runner.run({ language: "c", code: body(code), stdin: "" });
    expect(explainRun(r)[0]?.mistake).toBe(mistake);
  });
});
