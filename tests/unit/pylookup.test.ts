import { describe, expect, it } from "vitest";
import { applyMethod, CLEAN_START, dictLine, type DictOp, dictStep, type Entry, GLUES, LIMITS, METHODS, minutesOf, passes, PEOPLE, pyList, pySplit, RECORDS, SEPS, SET_OPS, setGoals, setResult, SIGNS, splitGoals, STATIONS, TALLIES, tally } from "@/components/lesson/pylookup";
import { runner } from "@/lib/runner";

/** Runs one Python program and returns its lines. */
const lines = async (code: string) => {
  const r = await runner.run({ language: "python", stdin: "", code });
  expect(r.stderr).toBe("");
  return r.stdout.replace(/\n$/, "").split("\n");
};
const py = JSON.stringify;

it("Text laundry: every path of three methods gives what Python gives", async () => {
  const paths = METHODS.flatMap((_, a) => METHODS.flatMap((_, b) => METHODS.map((_, c) => [a, b, c])));
  const mine = paths.map((p) => p.reduce(applyMethod, CLEAN_START));
  expect(await lines(paths.map((p) => `print(${py(CLEAN_START)}.${p.map((m) => METHODS[m]).join(".")} + "|")`).join("\n"))).toEqual(mine.map((x) => x + "|"));
  expect(mine).toContain("BIKE 7, no. 9");
  expect(mine).toContain("no. 7, no. 9");
});

describe("Cutting table", () => {
  const texts = ["Mira;42", "Mira;42;7", "Mira;;7", ";", "", " ", "  bike  7 is free ", "a, b,c", "none", ";a;", "a b;c d"];
  it("cuts and joins like Python", async () => {
    const all = texts.flatMap((t) => SEPS.flatMap((s) => GLUES.map((g) => ({ t, s, g }))));
    const real = await lines(all.map(({ t, s, g }) => `p = ${py(t)}.split(${s === null ? "" : py(s)})\nprint(p, ${py(g)}.join(p) + "|")`).join("\n"));
    all.forEach(({ t, s, g }, i) => { const p = pySplit(t, s); expect(`${pyList(p)} ${p.join(g)}|`).toBe(real[i]); });
  });
  it("gives the goals to the right settings", () => {
    const won = (t: string, s: string | null, g: string) => splitGoals(t, s, g).filter(Boolean);
    expect(won("Mira;42;7", ";", " / ")).toEqual(["three"]);
    expect(won("Mira;;7", ";", ";")).toEqual(["empty", "back"]);
    expect(won("Mira;42", " ", ";")).toEqual(["one"]);
    expect(won("Mira;42", ";", "")).toEqual(["glued"]);
    expect(won("", ";", ";")).toEqual([]);
  });
});

it("Phone book lab: every path of three lines behaves like a real dictionary", async () => {
  const ops: DictOp[] = ["set", "read", "get", "in", "del"], steps = ops.flatMap((op) => ["Mira", "Jo"].map((key) => ({ op, key })));
  const paths = steps.flatMap((a) => steps.flatMap((b) => steps.map((c) => [a, b, c])));
  const mine = paths.map((p) => {
    let d: readonly Entry[] = [["Mira", "555-01"]];
    const out: string[] = [];
    for (const [i, { op, key }] of p.entries()) {
      const r = dictStep(d, op, key, `555-0${i + 2}`);
      if (r.error) return [...out, r.error].join(" ");
      if (r.shows !== undefined) out.push(r.shows);
      d = r.d;
    }
    return [...out, d.map((e) => e.join("=")).join(",")].join(" ");
  });
  const code = paths.map((p) => p.map(({ op, key }, i) => dictLine(op, key, `555-0${i + 2}`)).join("\n"));
  const real = await lines(`for code in ${py(code)}:\n    out = []\n    n = {"phones": {"Mira": "555-01"}, "print": lambda x: out.append(str(x))}\n    try:\n        exec(code, n)\n        out.append(",".join(k + "=" + v for k, v in n["phones"].items()))\n    except KeyError as e:\n        out.append("KeyError: " + str(e))\n    print(" ".join(out))\n`);
  expect(mine).toEqual(real);
});

it("You are get: the dictionary grows like the real one, round by round", async () => {
  for (const { items } of TALLIES) {
    const real = await lines(`counts = {}\nfor name in ${py(items)}:\n    counts[name] = counts.get(name, 0) + 1\n    print(counts)\n`);
    items.forEach((_, i) => expect(`{${tally(items, i + 1).map(([k, v]) => `'${k}': ${v}`).join(", ")}}`).toBe(real[i]));
    // The buttons offer 0 to 3 as the old value.
    expect(Math.max(...tally(items, items.length).map(([, v]) => v))).toBeLessThanOrEqual(4);
  }
});

describe("Two days", () => {
  const groups = Array.from({ length: 32 }, (_, i) => PEOPLE.filter((_, k) => i & (1 << k)));
  it("gives the same people as Python for all sets and operators", async () => {
    const real = await lines(`groups = ${py(groups)}\nfor a in groups:\n    for b in groups:\n        a1, b1 = set(a), set(b)\n        print(sorted(a1 & b1), sorted(a1 | b1), sorted(a1 - b1))\n`);
    const mine = groups.flatMap((a) => groups.map((b) => SET_OPS.map((o) => pyList(setResult(a, b, o))).join(" ")));
    expect(mine).toEqual(real);
  });
  it("can reach every goal, and none at the start", () => {
    const all = new Set(groups.flatMap((a) => groups.flatMap((b) => SET_OPS.flatMap((o) => setGoals(a, b, o).filter(Boolean)))));
    expect([...all].sort()).toEqual(["all", "apart", "inside", "jo"]);
    expect(setGoals(["Ben", "Jo", "Mira"], ["Ana", "Jo"], "&").filter(Boolean)).toEqual([]);
  });
});

it("Ask the records: filters and adds up like Python, and every goal can be reached", async () => {
  const all = STATIONS.flatMap((station) => SIGNS.flatMap((sign) => LIMITS.map((limit) => ({ sign, limit, station }))));
  const real = await lines(`trips = ${py(RECORDS)}\n` + all.map((q) => `found = []\nfor trip in trips:\n    if trip["minutes"] ${q.sign} ${q.limit}${q.station === "any" ? "" : ` and trip["station"] == ${py(q.station)}`}:\n        found.append(trip)\ntotal = 0\nfor trip in found:\n    total = total + trip["minutes"]\nprint(len(found), total)`).join("\n"));
  const mine = all.map((q) => { const y = passes(q); return `${y.filter(Boolean).length} ${minutesOf(y)}`; });
  expect(mine).toEqual(real);
  for (const goal of [/^1 /, /^0 /, /^6 /, / 137$/]) expect(mine.some((m) => goal.test(m))).toBe(true);
  expect(passes({ sign: ">=", limit: 30, station: "any" }).filter(Boolean).length).toBeGreaterThan(passes({ sign: ">", limit: 30, station: "any" }).filter(Boolean).length);
});
