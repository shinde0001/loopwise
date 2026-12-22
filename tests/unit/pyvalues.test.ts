import { describe, expect, it } from "vitest";
import { BUILTINS_PY, combine, convert, KEYWORDS_PY, type Labels, LINES, nameVerdictPy, PARTS, pyFloat, readNumber, STARTS, tie, type Tool, type Value, written } from "@/components/lesson/pyvalues";
import { runner } from "@/lib/runner";

/** Runs one Python program and returns its lines. */
const lines = async (code: string) => {
  const r = await runner.run({ language: "python", stdin: "", code });
  expect(r.stderr).toBe("");
  return r.stdout.trimEnd().split("\n");
};
/** Evaluates many expressions in one run. The answer is the repr, or the name and text of the error. */
const values = (list: string[]) => lines(`for e in ${JSON.stringify(list)}:\n    try:\n        print(repr(eval(e)))\n    except SyntaxError:\n        print("SyntaxError")\n    except Exception as x:\n        print(type(x).__name__ + ": " + str(x))\n`);

it("Label lab: every path of three lines ends like the real program", async () => {
  const paths = LINES.flatMap((_, a) => LINES.flatMap((_, b) => LINES.map((_, c) => [a, b, c])));
  const mine = paths.map((p) => { let l: Labels | null = { minutes: 42, saved: null }; for (const i of p) l = l && tie(l, i); return l ? `${l.minutes} ${l.saved ?? "None"}` : "NameError"; });
  const real = await lines(`for p in ${JSON.stringify(paths.map((p) => p.map((i) => LINES[i]).join("\n")))}:\n    n = {"minutes": 42}\n    try:\n        exec(p, n)\n        print(n["minutes"], n.get("saved"))\n    except NameError:\n        print("NameError")\n`);
  expect(mine).toEqual(real);
  expect(mine).toContain("NameError");
  expect(tie({ minutes: 42, saved: 42 }, 1)).toEqual({ minutes: 47, saved: 42 });
});

describe("Number lab", () => {
  const typed = ["42", "-7", "1_000_000", "0", "00", "007", "-05", "0_7", "123456789012345678901234", "0.1", "0.5", "2.50", ".5", "3.", "-0.0", "-0.75", "19.99", "0.00001", "0.00012", "12345678901234567.0", "1234567890123456.5", "100000000000000000000.0", "1_000.25", "0.30000000", "2,50", "1, 000", "-3,4", "12,500,7", "12 000", "1.000.000", "1__0", "1_", "1_.5", "1._5", "4.4_4", "."];
  it("shows what Python shows", async () => {
    const real = await values(typed);
    typed.forEach((t, i) => expect(`${t} ${readNumber(t).shows}`).toBe(`${t} ${real[i]}`));
  });
  it("knows the value that is really stored", async () => {
    const floats = typed.filter((t) => readNumber(t).kind === "float" && t[0] !== "-");
    const real = await lines(`from decimal import Decimal\nfor t in ${JSON.stringify(floats)}:\n    d = format(Decimal(float(t)), "f")\n    print(d if "." in d else d + ".0", Decimal(float(t)) == Decimal(t.replace("_", "")))\n`);
    floats.forEach((t, i) => expect(`${readNumber(t).exact} ${readNumber(t).goal !== "near"}`.toLowerCase()).toBe(real[i].toLowerCase()));
  });
  it("gives each goal to the right number, and stays calm with nonsense", () => {
    expect(["1_000_000", "123456789012345678901", "0.1", "0.25", "2,50", "1.000.000", "1000000", "3.0"].map((t) => readNumber(t).goal)).toEqual(["million", "big", "near", "exact", "comma", "refused", undefined, undefined]);
    for (const t of ["", "-", "abc", "1e5", "_5", ",", "1,", "1.5,2", "--3"]) expect(readNumber(t).kind).toBe("none");
  });
  it("writes floats like Python", async () => {
    const all = [1e16, 1e15, 0.0001, 0.00001, 123.456, 1.5e-7, 2.5e20, 0.1 + 0.2, 1e22, 100, -4.5];
    expect(await lines(`for x in [${all.map((x) => (Number.isInteger(x) && Math.abs(x) < 1e21 ? `${x}.0` : x)).join(", ")}]:\n    print(x)\n`)).toEqual(all.map(pyFloat));
  });
});

it("Text lab: all combinations behave like Python", async () => {
  const all = PARTS.flatMap((a) => (["+", "*"] as const).flatMap((s) => PARTS.map((b) => [a, s, b] as const)));
  const real = await values(all.map((x) => x.join(" ")));
  all.forEach(([a, s, b], i) => { const r = combine(a, s, b); expect("error" in r ? r.error : r.text ? `'${r.value}'` : r.value).toBe(real[i]); });
});

it("Type changer: every chain of three tools gives what Python gives", async () => {
  const tools: Tool[] = ["int", "float", "str"], codes: string[] = [], mine: string[] = [];
  for (const start of [...STARTS, { type: "float", v: -2.9 } as Value]) for (const a of tools) for (const b of tools) for (const c of tools) {
    let now: Value | string = start;
    for (const t of [a, b, c]) if (typeof now !== "string") now = convert(now, t);
    codes.push(`${c}(${b}(${a}(${written(start)})))`);
    mine.push(typeof now === "string" ? now : written(now).replace(/"/g, "'"));
  }
  expect(mine).toEqual(await values(codes));
});

describe("Name desk", () => {
  it("knows the keywords and tools of Python", async () => {
    const [keywords, missing] = await lines(`import keyword, builtins\nprint(" ".join(keyword.kwlist))\nprint([b for b in ${JSON.stringify(BUILTINS_PY)} if not hasattr(builtins, b)])\n`);
    expect(KEYWORDS_PY.join(" ")).toBe(keywords);
    expect(missing).toBe("[]");
  });
  it("refuses exactly what Python refuses", async () => {
    const names = ["trips", "trips today", "2nd_trip", "trip2", "trip-count", "class", "print", "list", "_trips", "tripCount", "TRIPS", "trips!", "fahrräder", "x", "None", "trip.count", "trips²", "match"];
    const real = await lines(`import keyword\nfor n in ${JSON.stringify(names)}:\n    print(n.isidentifier() and not keyword.iskeyword(n))\n`);
    names.forEach((n, i) => expect(`${n} ${nameVerdictPy(n).kind !== "refused"}`).toBe(`${n} ${real[i] === "True"}`));
  });
  it("prefers names that say something", () => {
    expect(nameVerdictPy("trips_today").kind).toBe("good");
    for (const n of ["x", "len", "tripCount", "TRIPS", "_trips", "bikes", "fahrräder"]) expect(nameVerdictPy(n).kind).toBe("poor");
  });
});
