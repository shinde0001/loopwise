import { expect, it } from "vitest";
import {
  BUDGET, CITY, CITY_ROADS, EMPTY_SLOTS, ENDS_ACTS, ENDS_START, endsCall, endsStep, halveAll, heapIsValid, heapPop, heapPush,
  pathStart, pathStep, SHAPES, SIZES, STARTS, stepsFor, TABLE_KEYS, toyFind, toyPut, wayTo, type EndsAct, type Slots,
} from "@/components/lesson/pyaspeed";
import { runner } from "@/lib/runner";

const python = async (code: string) => {
  const r = await runner.run({ language: "python", stdin: "", code });
  expect(r.stderr).toBe("");
  return r.stdout;
};

it("the growth lab counts like the counted loops of the lesson", async () => {
  const sizes = [1, 2, 10, 1000, 2000];
  const real = await python(`def count(shape, n):
    trips = list(range(n))
    if shape == "index":
        return 1
    if shape == "loop":
        steps = 0
        for t in trips:
            steps += 1
        return steps
    if shape == "halving":
        steps = 0
        left = n
        while left > 1:
            left = left // 2
            steps += 1
        return steps
    seen = []
    steps = 0
    for t in trips:
        for s in seen:
            steps += 1
            if s == t:
                break
        else:
            seen.append(t)
    return steps


for shape in ${JSON.stringify(SHAPES.map((s) => s.id))}:
    print(*[count(shape, n) for n in ${JSON.stringify(sizes)}])
`);
  expect(real).toBe(SHAPES.map((s) => sizes.map((n) => stepsFor(s.id, n)).join(" ") + "\n").join(""));
  expect(stepsFor("hidden", 80000)).toBeGreaterThan(BUDGET);
  expect(stepsFor("hidden", 1000)).toBeLessThanOrEqual(BUDGET);
  expect(SIZES.every((n) => stepsFor("loop", n) <= BUDGET && stepsFor("halving", n) <= BUDGET)).toBe(true);
}, 30_000);

it("the table of 8 slots does what the toy table of the lesson does", async () => {
  const runs = [[12, 20, 7, 5, 28, 3, 31], [7, 31, 3, 12], [0, 8, 16, 24, 32, 40, 48, 56], [...TABLE_KEYS]];
  const asks = [20, 28, 4, 13, 64, 31];
  let mine = "";
  const code = runs.map((keys) => {
    let slots: Slots = EMPTY_SLOTS;
    for (const k of keys) { const r = toyPut(slots, k); slots = r.slots; mine += `${r.path.join(",")}\n`; }
    mine += `${slots.map((x) => (x === null ? "None" : x)).join(" ")}\n`;
    for (const a of asks) { const f = toyFind(slots, a); mine += `${f.found} ${f.path.length}\n`; }
    return `slots = [None] * 8
for key in ${JSON.stringify(keys)}:
    slot = key % 8
    path = []
    while slots[slot] is not None:
        path.append(slot)
        slot = (slot + 1) % 8
    path.append(slot)
    slots[slot] = key
    print(",".join(str(p) for p in path))
print(*slots)
for wanted in ${JSON.stringify(asks)}:
    slot = wanted % 8
    looks = 0
    found = False
    while looks < 8:
        looks += 1
        if slots[slot] is None:
            break
        if slots[slot] == wanted:
            found = True
            break
        slot = (slot + 1) % 8
    print(found, looks)
`;
  });
  expect(await python(code.join("\n"))).toBe(mine.replace(/true/g, "True").replace(/false/g, "False"));
}, 30_000);

it("the deque lab behaves like collections.deque", async () => {
  const acts: EndsAct[] = ["pop", "append", "append", "appendleft", "rotate", "pop", "popleft", ...ENDS_ACTS, "popleft", "popleft", "popleft", "popleft"];
  let s = ENDS_START;
  const lines = ["from collections import deque", "bikes = deque()"];
  const mine = acts.map((act) => {
    lines.push(`try:\n    print(${endsCall(act, s.next)})\nexcept IndexError:\n    print("IndexError")`);
    const r = endsStep(s, act); s = r.state;
    return r.shows;
  });
  lines.push("print(list(bikes))");
  expect(await python(lines.join("\n"))).toBe([...mine, `[${s.items.join(", ")}]`].join("\n") + "\n");
}, 30_000);

it("the heap lab keeps the list exactly as heapq does", async () => {
  const pushes = [[5, 3, 8, 1, 9, 2, 7], [1, 2, 3, 4, 5, 6, 7], [7, 6, 5, 4, 3, 2, 1], [5, 5, 3, 3, 9, 1, 1]];
  let mine = "";
  const code = pushes.map((xs) => {
    let h: number[] = [];
    for (const x of xs) { h = heapPush(h, x).heap; mine += `[${h.join(", ")}]\n`; expect(heapIsValid(h)).toBe(true); }
    while (h.length) { const r = heapPop(h); h = r.heap; mine += `${r.out} [${h.join(", ")}]\n`; expect(heapIsValid(h)).toBe(true); }
    return `import heapq\nh = []\nfor x in ${JSON.stringify(xs)}:\n    heapq.heappush(h, x)\n    print(h)\nwhile h:\n    out = heapq.heappop(h)\n    print(out, h)`;
  });
  expect(await python(code.join("\n"))).toBe(mine);
  expect(heapPop([]).out).toBeNull();
}, 30_000);

it("the bisect lab finds the places of bisect_left and bisect_right", async () => {
  const xs = [500, 600, 615, 616, 630, 641, 700, 800];
  const real = await python(`from bisect import bisect_left, bisect_right\nstarts = ${JSON.stringify(STARTS)}\nfor x in ${JSON.stringify(xs)}:\n    print(bisect_left(starts, x), bisect_right(starts, x))`);
  expect(real).toBe(xs.map((x) => `${halveAll(STARTS, x, "left").low} ${halveAll(STARTS, x, "right").low}`).join("\n") + "\n");
  expect(halveAll(STARTS, 630, "left").questions).toBe(4);
});

it("the route lab pops, skips and finishes like the Dijkstra loop of the lesson", async () => {
  let mine = "";
  for (const start of CITY) {
    let s = pathStart(start);
    while (s.heap.length) {
      const r = pathStep(s);
      mine += r.event.startsWith("Skip") ? "skip\n" : `finish ${r.state.done.at(-1)} ${r.state.best[r.state.done.at(-1)!]}\n`;
      s = r.state;
    }
    mine += `${wayTo(s, "Zoo", start)!.join(" ")}\n`;
  }
  const real = await python(`import heapq
from collections import defaultdict

roads = defaultdict(list)
for a, b, m in ${JSON.stringify(CITY_ROADS)}:
    roads[a].append((b, m))
    roads[b].append((a, m))

for start in ${JSON.stringify(CITY)}:
    best = {start: 0}
    came_from = {}
    heap = [(0, start)]
    while heap:
        minutes, station = heapq.heappop(heap)
        if minutes > best[station]:
            print("skip")
            continue
        print("finish", station, minutes)
        for nxt, cost in roads[station]:
            new = minutes + cost
            if nxt not in best or new < best[nxt]:
                best[nxt] = new
                came_from[nxt] = station
                heapq.heappush(heap, (new, nxt))
    way = ["Zoo"]
    while way[-1] != start:
        way.append(came_from[way[-1]])
    print(*reversed(way))
`);
  expect(real).toBe(mine);
  expect(mine).toContain("skip");
}, 30_000);
