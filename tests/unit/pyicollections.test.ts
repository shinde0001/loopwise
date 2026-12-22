import { describe, expect, it } from "vitest";
import { asLoop, BOARD, buildDict, buildList, DEED_CODE, describeList, dictCode, dictGoals, FILTERS, FRONTS, listGoals, movesFor, movesToEmpty, PARTS, PATTERNS, posts, pyRow, pyValue, rank, rankCode, rankGoals, RIDES, RULES, starGoals, STOPS, unpackInto } from "@/components/lesson/pyicollections";
import { runner } from "@/lib/runner";

/** Runs one Python program and returns its lines. */
const lines = async (code: string) => {
  const r = await runner.run({ language: "python", stdin: "", code });
  expect(r.stderr).toBe("");
  return r.stdout.replace(/\n$/, "").split("\n");
};
const won = (g: readonly unknown[]) => g.filter(Boolean);

describe("Names and values", () => {
  const all = PATTERNS.flatMap((p) => Array.from({ length: STOPS.length + 1 }, (_, n) => ({ p, n })));
  it("unpacks like Python, with the same messages", async () => {
    const real = await lines(all.map(({ p, n }) => `try:\n    ${p} = ${pyRow(STOPS.slice(0, n))}\n    print(${p.replace("*", "").split(", ").join(", ")}, sep="|")\nexcept ValueError as e:\n    print(e)`).join("\n"));
    all.forEach(({ p, n }, i) => {
      const r = unpackInto(p, STOPS.slice(0, n));
      expect(real[i]).toBe(r.error ?? r.names!.map(([, v]) => (typeof v === "string" ? v : pyRow(v))).join("|"));
    });
  });
  it("can reach every goal", () => {
    expect(new Set(all.flatMap(({ p, n }) => won(starGoals(p, n))))).toEqual(new Set(["empty", "one", "few", "many", "middle"]));
    expect(won(starGoals("a, b", 1))).toEqual([]);
  });
});

it("Round by round: line, loop and lab give the same list", async () => {
  const all = FRONTS.flatMap((_, f) => FILTERS.map((_, q) => [f, q] as const));
  const real = await lines(`trips = ${pyRow(RIDES)}\n` + all.map(([f, q]) => `print(${describeList(f, q)})\n${asLoop(f, q)}\nprint(result)`).join("\n"));
  all.forEach(([f, q], i) => { expect(real[2 * i]).toBe(pyRow(buildList(f, q))); expect(real[2 * i + 1]).toBe(real[2 * i]); });
  expect(new Set(all.flatMap(([f, q]) => won(listGoals(f, q)))).size).toBe(5);
});

it("What survives: every setting keeps the entries that Python keeps", async () => {
  const all = [false, true].flatMap((fixed) => PARTS.flatMap((k) => [...PARTS, null].map((v) => ({ fixed, k, v }))));
  const real = await lines(all.map(({ fixed, k, v }) => `codes = dict([${posts(fixed).map(([n, c]) => `('${n}', '${c}')`).join(", ")}])\nr = ${dictCode(k, v)}\nprint(${v ? "list(r.items())" : "sorted(r)"})`).join("\n"));
  all.forEach(({ fixed, k, v }, i) => {
    const { entries, lost } = buildDict(posts(fixed), k, v);
    expect(entries.length + lost.length).toBe(5);
    const mine = v ? `[${entries.map(([a, b]) => `(${pyValue(a)}, ${pyValue(b!)})`).join(", ")}]` : pyRow(entries.map(([a]) => a).sort((a, b) => (a < b ? -1 : 1)));
    expect(mine).toBe(real[i]);
  });
  expect(new Set(all.flatMap(({ fixed, k, v }) => won(dictGoals(fixed, k, v)))).size).toBe(4);
  expect(buildDict(posts(false), "code", "name").lost).toEqual(["Park"]);
});

it("Ranking desk: every setting sorts like Python", async () => {
  const all = RULES.flatMap((a) => [null, ...RULES].flatMap((b) => [false, true].map((down) => ({ a, b, down }))));
  const real = await lines(`stations = [${BOARD.map((s) => `{"name": "${s.name}", "trips": ${s.trips}, "free": ${s.free}}`).join(", ")}]\n` + all.map(({ a, b, down }) => `try:\n    print(",".join([s["name"] for s in ${rankCode(a, b, down)}]))\nexcept TypeError as e:\n    print(e)`).join("\n"));
  all.forEach(({ a, b, down }, i) => { const r = rank(a, b, down); expect(r.error ?? r.list!.map((x) => x.station.name).join()).toBe(real[i]); });
  expect(won(rankGoals("-trips", "name", false))).toEqual(["official"]);
  expect(won(rankGoals("free", "-trips", false))).toEqual(["van"]);
  expect(won(rankGoals("trips", "name", true))).toEqual(["back"]);
  expect(won(rankGoals("-trips", null, false))).toEqual(["stable"]);
  expect(won(rankGoals("trips", null, true))).toEqual(["stable"]);
  expect(won(rankGoals("name", "-name", false))).toEqual(["error"]);
});

it("Who has to move: as many as get a new position in a real list", async () => {
  const deeds = ["first", "last", "join", "push"] as const, sizes = [1, 2, 10, 1000];
  const real = await lines(`from collections import deque\n` + sizes.flatMap((n) => deeds.map((d) => `queue = list(range(${n}))\n${DEED_CODE.list[d]}\nprint(len([1 for i, x in enumerate(queue) if x != "new" and x != i]))\nqueue = deque(range(${n}))\n${DEED_CODE.deque[d]}\nprint(0)`)).join("\n"));
  sizes.flatMap((n) => deeds.map((d) => [n, d] as const)).forEach(([n, d], i) => {
    expect(String(movesFor("list", d, n))).toBe(real[2 * i]);
    expect(String(movesFor("deque", d, n))).toBe(real[2 * i + 1]);
  });
  for (const n of [0, 1, 4, 1000]) {
    let sum = 0;
    for (let k = n; k > 0; k--) sum += movesFor("list", "first", k);
    expect(movesToEmpty("list", n)).toBe(sum);
  }
});
