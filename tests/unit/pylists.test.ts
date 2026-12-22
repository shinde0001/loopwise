import { describe, expect, it } from "vitest";
import { changeList, CHANGES, isEqual, isSame, mark, PILES, placeOf, pyList, SHARE_LINES, SHARE_START, shareStep, sliceAt, sortBy, walkAndRemove, WALKS, WEEK, type Key, type Way } from "@/components/lesson/pylists";
import { runner } from "@/lib/runner";

const python = async (code: string) => {
  const r = await runner.run({ language: "python", stdin: "", code });
  expect(r.stderr).toBe("");
  return r.stdout.trimEnd().split("\n");
};

it("positions count from both ends, like in Python", async () => {
  const real = await python("a = list(range(10))\nfor n in range(6):\n    for i in range(-7, 8):\n        try:\n            print(a[:n][i])\n        except IndexError:\n            print('null')\n");
  const mine: string[] = [];
  for (let n = 0; n < 6; n++) for (let i = -7; i < 8; i++) mine.push(String(placeOf(n, i)));
  expect(mine).toEqual(real);
});

it("every line of the workshop changes the list like the real one", async () => {
  const starts = [[12, 7, 31, 7], [7], [], [5, 31]];
  const calls = CHANGES.map((c) => (/^(del|bikes\[)/.test(c) ? `${c}\n        back = ''` : `back = ${c}`));
  const real = await python(starts.map((s) => calls.map((c) => `bikes = ${pyList(s)}\nif True:\n    try:\n        ${c}\n        print(bikes, back)\n    except Exception as e:\n        print(f'{type(e).__name__}: {e}')\n`).join("")).join(""));
  const mine = starts.flatMap((s) => CHANGES.map((_, i) => { const r = changeList(s, i); return r.error || `${pyList(r.list)} ${r.back}`; }));
  expect(mine.map((x) => x.trim())).toEqual(real.map((x) => x.trim()));
});

it("removing during the loop skips the same items as Python", async () => {
  for (const w of WALKS) {
    const real = await python(`trips = ${pyList(w)}\nfor m in trips:\n    saw = m\n    if m < 5:\n        trips.remove(m)\n    print(saw, trips)\nprint(trips)`);
    const { looks, end } = walkAndRemove(w);
    expect([...looks.map((l) => `${l.saw} ${pyList(l.after)}`), pyList(end)]).toEqual(real);
  }
  expect(WALKS.map((w) => walkAndRemove(w).end.filter((t) => t < 5).length)).toEqual([0, 1, 2]);
});

it("two names share a list exactly when they do in Python", async () => {
  const orders: number[][] = [];
  for (let a = 0; a < 4; a++) for (let b = 0; b < 4; b++) for (let c = 0; c < 4; c++) orders.push([a, b, c]);
  const real = await python(orders.map((o) => `trips = [42, 7]\nbackup = None\n${o.map((i) => SHARE_LINES[i]).join("\n")}\nprint(trips, backup, trips == backup, trips is backup)\n`).join(""));
  const mine = orders.map((o) => {
    const s = o.reduce(shareStep, SHARE_START), say = (b: boolean) => (b ? "True" : "False");
    return `${pyList(s.lists[s.trips])} ${s.backup < 0 ? "None" : pyList(s.lists[s.backup])} ${say(isEqual(s))} ${say(isSame(s))}`;
  });
  expect(mine).toEqual(real);
});

it("slices take the same items as Python, for every start, stop and step", async () => {
  const ends = [null, ...Array.from({ length: 17 }, (_, i) => i - 8)];
  const real = await python(`w = ${pyList(WEEK)}\nends = [None] + list(range(-8, 9))\nfor a in ends:\n    for b in ends:\n        print(*[w[a:b:s] for s in (1, 2, 3, -1)])\n`);
  expect(ends.flatMap((a) => ends.map((b) => [1, 2, 3, -1].map((s) => pyList(sliceAt(7, a, b, s).map((i) => WEEK[i]))).join(" ")))).toEqual(real);
});

describe("the sorting desk", () => {
  it("sorts like sorted(), with every key, in both directions", async () => {
    const all = PILES.flatMap((p) => (["", "len", "int"] as Key[]).flatMap((key) => [false, true].map((down) => ({ p, key, down }))));
    const real = await python(all.map(({ p, key, down }) => `try:\n    print(sorted(${pyList(p.items)}, key=${key || "None"}, reverse=${down ? "True" : "False"}))\nexcept Exception as e:\n    print(f'{type(e).__name__}: {e}')\n`).join(""));
    expect(all.map(({ p, key, down }) => { const r = sortBy(p.items, key, down); return r.error || pyList(r.list); })).toEqual(real);
  });
});

it("a table made with * twice has one row, a table made with a loop has three", async () => {
  const build = { star: "docks = [[0] * 3] * 3", loop: "docks = []\nfor row in range(3):\n    docks.append([0] * 3)" };
  for (const way of ["star", "loop"] as Way[]) {
    const real = await python(`${build[way]}\ndocks[0][2] = 1\nprint(docks)\ndocks[2][0] = 1\nprint(docks)`);
    const one = mark([[0, 0, 0], [0, 0, 0], [0, 0, 0]], way, 0, 2), two = mark(one, way, 2, 0);
    expect([one, two].map((t) => `[${t.map(pyList).join(", ")}]`)).toEqual(real);
  }
});
