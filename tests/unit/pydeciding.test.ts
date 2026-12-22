import { describe, expect, it } from "vitest";
import { askPy, fairPrice, followPy, gatePy, intPy, isdigitPy, LISTS_PY, shortPy, SIGNS_PY, VALUES_PY, type ListPy } from "@/components/lesson/pydeciding";
import { runner } from "@/lib/runner";

const py = async (code: string) => { const r = await runner.run({ language: "python", code, stdin: "" }); expect(r.stderr).toBe(""); return r.stdout.trimEnd().split("\n"); };
/** Python code that prints the result of an expression, or the name of its error. */
const safe = (expression: string) => `try:\n    print(${expression})\nexcept Exception as e:\n    print(type(e).__name__)`;

it("answers every comparison like Python", async () => {
  const all = VALUES_PY.flatMap((a) => SIGNS_PY.flatMap((s) => VALUES_PY.map((b) => ({ a, s, b }))));
  expect(await py(all.map(({ a, s, b }) => safe(`${a.code} ${s} ${b.code}`)).join("\n"))).toEqual(all.map(({ a, s, b }) => askPy(a.value, s, b.value)));
}, 30_000);

describe("the price lists", () => {
  it("give the same price as the real code, and mark the lines that really run", async () => {
    for (const list of Object.keys(LISTS_PY) as ListPy[]) {
      const code = LISTS_PY[list].code;
      const got = await py(`for minutes in range(1, 91):\n${code.split("\n").map((l) => "    " + l).join("\n")}\n    print(price)`);
      expect(got).toEqual(Array.from({ length: 90 }, (_, i) => String(followPy(list, i + 1).price)));
      for (const m of [12, 30, 31, 60, 61]) {
        const lines = code.split("\n"), { states } = followPy(list, m);
        expect(states).toHaveLength(lines.length);
        // Every line that sets a price also says its own number.
        const told = await py(`minutes = ${m}\n${lines.map((l, i) => (l.includes("price =") ? `${l}; print(${i})` : l)).join("\n")}`);
        expect(told).toEqual(lines.flatMap((l, i) => (l.includes("price =") && states[i] === "runs" ? [String(i)] : [])));
      }
    }
  }, 60_000);
  it("only the first one is always fair", () => {
    const wrong = (l: ListPy) => Array.from({ length: 90 }, (_, i) => i + 1).filter((m) => followPy(l, m).price !== fairPrice(m)).length;
    expect([wrong("right"), wrong("wide"), wrong("ifs")]).toEqual([0, 30, 30]);
    expect(followPy("right", 12).states[2]).toBe("not asked");
    expect(followPy("ifs", 12).states).toEqual(["runs", "yes", "runs", "yes", "runs"]);
  });
});

it("and / or stop where Python stops", async () => {
  const cases = [0, 1, 2, 5].flatMap((t) => [0, 60, 90, 300].flatMap((m) => (["and", "or"] as const).flatMap((w) => [true, false].map((g) => ({ t, m, w, g })))));
  const code = cases.map(({ t, m, w, g }) => {
    const guard = `ask("trips > 0", lambda: ${t} > 0)`, average = `ask("minutes / trips > 45", lambda: ${m} / ${t} > 45)`;
    return `log = []\ntry:\n    result = ${g ? guard : average} ${w} ${g ? average : guard}\nexcept ZeroDivisionError as e:\n    result = type(e).__name__\nprint(result, len(log))`;
  }).join("\n");
  const got = await py(`def ask(name, f):\n    log.append(name)\n    return f()\n${code}`);
  expect(got).toEqual(cases.map(({ t, m, w, g }) => { const r = shortPy(t, m, w, g); return `${r.result} ${r.parts.filter((p) => p.answer !== "not asked").length}`; }));
}, 30_000);

it("the input checks judge every text like Python", async () => {
  const texts = ["25", " 25 ", "twenty", "", "  ", "0", "007", "-5", "+5", "2.5", "2,5", "1440", "1441", "1 000", "1_000", "_1", "1__0", "-0", "²", "2²", "③", "٣", "٢٥", "３０", "½", "2O", "12a4", "--5", "- 5", "9\t"];
  const list = `[${texts.map((t) => JSON.stringify(t)).join(", ")}]`;
  const got = await py(`for t in ${list}:\n    try:\n        n = int(t)\n    except ValueError:\n        n = None\n    print(t.isdigit(), n)`);
  expect(got).toEqual(texts.map((t) => `${isdigitPy(t) ? "True" : "False"} ${intPy(t) ?? "None"}`));
  for (const strip of [true, false]) for (const check of [true, false]) {
    const ends = await py(`for typed in ${list}:\n    ${strip ? "typed = typed.strip()" : "pass"}\n    try:\n        if ${check ? "not typed.isdigit()" : "False"}:\n            print("digits")\n        elif int(typed) < 1 or int(typed) > 1440:\n            print("limits")\n        else:\n            print("passed")\n    except ValueError:\n        print("error")`);
    expect(ends).toEqual(texts.map((t) => gatePy(t, strip, check).end));
  }
}, 30_000);
