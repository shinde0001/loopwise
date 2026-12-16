import { describe, expect, it } from "vitest";
import { binaryLooks, linearLooks, MERGE_PAIRS, mergeAll, pairLooks, heapPop, heapPush, hashGet, hashGrow, hashNew, hashPut, placeTree, treeHeight, treeOf, treeSearch } from "@/components/lesson/structuring";
import { runner } from "@/lib/runner";

const run = (code: string) => runner.run({ language: "c", code, stdin: "" });

describe("measuring cost", () => {
  it("the three counters equal the counters of real C programs", async () => {
    const small = [1, 2, 3, 7, 8, 100, 1000, 2000];
    const big = [1000, 2000, 4000, 8000, 16000, 32000, 64000, 128000, 256000, 512000, 1024000];
    const code = `#include <stdio.h>
long linear(int n) { long s = 0; for (int i = 0; i < n; i++) { s++; } return s; }
long binary(int n) { long s = 0; int low = 0, high = n - 1; while (low <= high) { int mid = low + (high - low) / 2; s++; low = mid + 1; } return s; }
long pairs(int n) { long s = 0; for (int i = 0; i < n; i++) { for (int j = i + 1; j < n; j++) { s++; } } return s; }
int main(void) {
    int small[] = {${small.join(",")}};
    int big[] = {${big.join(",")}};
    for (int i = 0; i < ${small.length}; i++) { printf("%d %ld %ld %ld\\n", small[i], linear(small[i]), binary(small[i]), pairs(small[i])); }
    for (int i = 0; i < ${big.length}; i++) { printf("%d %ld %ld\\n", big[i], linear(big[i]), binary(big[i])); }
    return 0;
}`;
    const r = await run(code);
    expect(r.status).toBe("ok");
    const lines = r.stdout.trim().split("\n");
    expect(lines.slice(0, small.length)).toEqual(small.map((n) => `${n} ${linearLooks(n)} ${binaryLooks(n)} ${pairLooks(n)}`));
    expect(lines.slice(small.length)).toEqual(big.map((n) => `${n} ${linearLooks(n)} ${binaryLooks(n)}`));
  }, 60_000);

  it("binary search looks are floor(log2 n) + 1", () => {
    for (const n of [1, 2, 3, 4, 1000, 1_000_000]) expect(binaryLooks(n)).toBe(Math.floor(Math.log2(n)) + 1);
  });
});

describe("sorting", () => {
  it("the merge lab counts like a real merge", async () => {
    const decl = MERGE_PAIRS.map(([a, b], k) => `int a${k}[] = {${a.join(",")}}; int b${k}[] = {${b.join(",")}}; show(a${k}, ${a.length}, b${k}, ${b.length});`).join("\n");
    const code = `#include <stdio.h>
void show(const int *left, int nl, const int *right, int nr) {
    int i = 0, j = 0; long comparisons = 0;
    while (i < nl || j < nr) {
        if (i < nl && j < nr) { comparisons++; if (left[i] <= right[j]) { printf("%d ", left[i]); i++; } else { printf("%d ", right[j]); j++; } }
        else if (i < nl) { printf("%d ", left[i]); i++; } else { printf("%d ", right[j]); j++; }
    }
    printf("| %ld\\n", comparisons);
}
int main(void) {
${decl}
    return 0;
}`;
    const r = await run(code);
    expect(r.status).toBe("ok");
    expect(r.stdout.trim().split("\n")).toEqual(MERGE_PAIRS.map((_, k) => { const m = mergeAll(k); return `${m.out.join(" ")} | ${m.comparisons}`; }));
  }, 60_000);
});

describe("trees", () => {
  const cases: { insert: number[]; want: number[] }[] = [
    { insert: [50, 30, 70, 20, 40, 60, 80], want: [60, 20, 65, 10, 50] },
    { insert: [10, 20, 30, 40, 50, 60, 70], want: [70, 5, 35] },
    { insert: [45, 45, 45], want: [45, 46] },
    { insert: [5, 3, 8, 3, 5, 1, 9, 7], want: [7, 4, 9, 1] },
  ];
  it("height and looks equal those of a real C tree", async () => {
    const calls = cases.map((c, k) => `{ int in[] = {${c.insert.join(",")}}; int want[] = {${c.want.join(",")}}; struct Node *root = NULL;
      for (int i = 0; i < ${c.insert.length}; i++) { root = insert(root, in[i]); }
      printf("case ${k}: height %d", height(root));
      for (int i = 0; i < ${c.want.length}; i++) { int looks = 0; int found = search(root, want[i], &looks); printf(" | %d %d %d", want[i], found, looks); }
      printf("\\n"); }`).join("\n");
    const code = `#include <stdio.h>
#include <stdlib.h>
struct Node { int number; struct Node *left; struct Node *right; };
struct Node *insert(struct Node *root, int number) {
    if (root == NULL) { struct Node *n = malloc(sizeof *n); n->number = number; n->left = NULL; n->right = NULL; return n; }
    if (number < root->number) { root->left = insert(root->left, number); } else if (number > root->number) { root->right = insert(root->right, number); }
    return root;
}
int search(const struct Node *root, int want, int *looks) {
    const struct Node *node = root;
    while (node != NULL) { (*looks)++; if (want == node->number) { return 1; } node = want < node->number ? node->left : node->right; }
    return 0;
}
int height(const struct Node *root) { if (root == NULL) { return 0; } int l = height(root->left), r = height(root->right); return 1 + (l > r ? l : r); }
int main(void) {
${calls}
    return 0;
}`;
    const r = await run(code);
    expect(r.status).toBe("ok");
    expect(r.stdout.trim().split("\n")).toEqual(cases.map((c, k) => {
      const t = treeOf(c.insert);
      return `case ${k}: height ${treeHeight(t)}` + c.want.map((w) => { const s = treeSearch(t, w); return ` | ${w} ${s.found ? 1 : 0} ${s.path.length}`; }).join("");
    }));
  }, 60_000);

  it("places the nodes in the in-order, so the x values are sorted", () => {
    const placed = placeTree(treeOf([50, 30, 70, 20, 40, 60, 80]));
    expect(placed.map((p) => p.v)).toEqual([20, 30, 40, 50, 60, 70, 80]);
    expect(placed.map((p) => p.x)).toEqual([0, 1, 2, 3, 4, 5, 6]);
    expect(treeHeight(treeOf([10, 20, 30, 40, 50, 60, 70]))).toBe(7);
  });
});

describe("hash tables", () => {
  it("put, grow and get equal a real table with chains", async () => {
    const keys = [101, 202, 303, 404, 505, 606, 707, 811, 15, 22, 36, 1000, 2000, 3000];
    const queries = [202, 999, 811, 15, 36, 2000, 7];
    let t = hashNew(7);
    for (const k of keys.slice(0, 8)) t = hashPut(t, k);
    t = hashGrow(t);
    for (const k of keys.slice(8)) t = hashPut(t, k);
    const code = `#include <stdio.h>
#include <stdlib.h>
struct Entry { int number; struct Entry *next; };
struct Table { struct Entry **buckets; int size; };
void put(struct Table *t, int number) {
    struct Entry *e = malloc(sizeof *e); unsigned int i = (unsigned int)number % (unsigned int)t->size;
    e->number = number; e->next = t->buckets[i]; t->buckets[i] = e;
}
void grow(struct Table *t) {
    int ns = t->size * 2; struct Entry **f = calloc(ns, sizeof *f);
    for (int b = 0; b < t->size; b++) { struct Entry *e = t->buckets[b]; while (e) { struct Entry *nx = e->next; unsigned int i = (unsigned int)e->number % (unsigned int)ns; e->next = f[i]; f[i] = e; e = nx; } }
    free(t->buckets); t->buckets = f; t->size = ns;
}
int main(void) {
    int keys[] = {${keys.join(",")}}; int queries[] = {${queries.join(",")}};
    struct Table t; t.size = 7; t.buckets = calloc(7, sizeof *t.buckets);
    for (int i = 0; i < 8; i++) put(&t, keys[i]);
    grow(&t);
    for (int i = 8; i < ${keys.length}; i++) put(&t, keys[i]);
    for (int b = 0; b < t.size; b++) { printf("%d:", b); for (struct Entry *e = t.buckets[b]; e; e = e->next) printf(" %d", e->number); printf("\\n"); }
    for (int q = 0; q < ${queries.length}; q++) {
        int looks = 0, found = 0; unsigned int i = (unsigned int)queries[q] % (unsigned int)t.size;
        for (struct Entry *e = t.buckets[i]; e; e = e->next) { looks++; if (e->number == queries[q]) { found = 1; break; } }
        printf("q %d %d %d\\n", queries[q], found, looks);
    }
    return 0;
}`;
    const r = await run(code);
    expect(r.status).toBe("ok");
    const want = t.buckets.map((b, i) => `${i}:${b.map((k) => ` ${k}`).join("")}`).concat(queries.map((q) => { const g = hashGet(t, q); return `q ${q} ${g.found ? 1 : 0} ${g.looks}`; }));
    expect(r.stdout.trim().split("\n")).toEqual(want);
  }, 60_000);
});

describe("heaps", () => {
  it("push and pop equal a real heap, with swaps", async () => {
    const ops = [40, 25, 60, 10, 35, 50, 30, -1, 5, -1, -1, 70, -1, -1, -1, 25, 25, -1, -1, -1, -1, -1];
    const code = `#include <stdio.h>
int items[64]; int size = 0; int swaps = 0;
void swap(int *a, int *b) { int s = *a; *a = *b; *b = s; swaps++; }
void push(int v) { int i = size; items[i] = v; size++; while (i > 0 && items[i] < items[(i - 1) / 2]) { swap(&items[i], &items[(i - 1) / 2]); i = (i - 1) / 2; } }
int pop(void) { int top = items[0]; size--; items[0] = items[size]; int i = 0;
  while (2 * i + 1 < size) { int c = 2 * i + 1; if (c + 1 < size && items[c + 1] < items[c]) { c++; } if (items[c] >= items[i]) { break; } swap(&items[i], &items[c]); i = c; }
  return top; }
int main(void) {
    int ops[] = {${ops.join(",")}};
    for (int k = 0; k < ${ops.length}; k++) {
        swaps = 0;
        if (ops[k] >= 0) { push(ops[k]); printf("push"); } else if (size == 0) { printf("empty\\n"); continue; } else { printf("pop %d", pop()); }
        printf(" %d |", swaps); for (int i = 0; i < size; i++) { printf(" %d", items[i]); } printf("\\n");
    }
    return 0;
}`;
    const r = await run(code);
    expect(r.status).toBe("ok");
    let items: number[] = [];
    const want = ops.map((o) => {
      if (o >= 0) { const p = heapPush(items, o); items = p.items; return `push ${p.swaps} |${items.map((x) => ` ${x}`).join("")}`; }
      const p = heapPop(items);
      if (!p) return "empty";
      items = p.items;
      return `pop ${p.top} ${p.swaps} |${items.map((x) => ` ${x}`).join("")}`;
    });
    expect(r.stdout.trim().split("\n")).toEqual(want);
  }, 60_000);
});
