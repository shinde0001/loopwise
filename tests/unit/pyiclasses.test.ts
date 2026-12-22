import { describe, expect, it } from "vitest";
import { DATA_LINES, dataCode, dataRun, FREE_LINES, FREE_START, freeCode, freeGoals, type FreeLine, freeShown, freeStep, type Home, type Keep, NAME_LINES, nameGoals, type NameLine, nameStep, SHARE_LINES, shareCode, shareGoals, type ShareLine, shareRead, shareStart, shareStep, SPECIAL_LINES, specialCode, specialGoals, specialRun, WORLD, WORLD_CODE } from "@/components/lesson/pyiclasses";
import { runner } from "@/lib/runner";

/** Runs many programs in one go. Returns for each its printed text, plus the last line of an error. */
const each = async (programs: string[]) => {
  const r = await runner.run({ language: "python", stdin: "", code: `import contextlib, io, json\nfor code in json.loads(${JSON.stringify(JSON.stringify(programs))}):\n    out = io.StringIO()\n    try:\n        with contextlib.redirect_stdout(out):\n            exec(code, {"__name__": "__main__"})\n    except Exception as e:\n        out.write(type(e).__name__ + ": " + str(e))\n    print(json.dumps(out.getvalue().strip()))\n` });
  expect(r.stderr).toBe("");
  return r.stdout.trim().split("\n").map((l) => JSON.parse(l) as string);
};
const paths = <T,>(xs: readonly T[], n: number): T[][] => n === 0 ? [[]] : paths(xs, n - 1).flatMap((p) => xs.map((x) => [...p, x]));
const list = (xs: number[]) => `[${xs.join(", ")}]`;
const cap = (b: boolean) => b ? "True" : "False";

describe("How many bikes are there?", () => {
  it("follows Python on every path of three lines", async () => {
    const all = paths(NAME_LINES, 3);
    const real = await each(all.map((p) => `${WORLD_CODE}\n${p.join("\n")}\nprint(a.number, a.km, b.number, b.km, a is b)`));
    expect(real).toEqual(all.map((p) => {
      const w = p.reduce(nameStep, WORLD), a = w.objects[w.a], b = w.objects[w.b];
      return `${a.number} ${a.km} ${b.number} ${b.km} ${cap(w.a === w.b)}`;
    }));
  });
  it("can reach every goal", () => {
    const end = (...p: NameLine[]) => nameGoals(p.reduce(nameStep, WORLD), p.at(-1)!);
    expect(end("b = Bike(7, 100)")).toEqual(expect.arrayContaining(["twins", "lost"]));
    expect(end("b = a", "b.ride(5)")).toEqual(expect.arrayContaining(["shared", "both"]));
  });
});

describe("On the class, or on the object?", () => {
  it("follows Python on every path of three lines", async () => {
    for (const home of ["class", "init"] as Home[]) {
      const all = paths(SHARE_LINES, 3);
      const real = await each(all.map((p) => `${shareCode(home)}\n${p.join("\n")}\nprint(harbour.bikes, harbour.opens, park.bikes, park.opens)`));
      expect(real).toEqual(all.map((p) => {
        const s = p.reduce(shareStep, shareStart(home)), h = shareRead(s, "harbour"), k = shareRead(s, "park");
        return `${list(h.bikes)} ${h.opens} ${list(k.bikes)} ${k.opens}`;
      }));
    }
  });
  it("can reach every goal", () => {
    const end = (home: Home, ...p: ShareLine[]) => shareGoals(p.reduce(shareStep, shareStart(home)), p.at(-1)!);
    expect(end("class", "harbour.bikes.append(7)")).toContain("leak");
    expect(end("init", "harbour.bikes.append(7)")).toContain("apart");
    expect(end("init", "Station.opens = 9")).toContain("all");
    expect(end("class", "park.opens = 11", "Station.opens = 9")).toContain("hide");
  });
});

it("Which method does Python call? Every setting prints what Python prints", async () => {
  const all = paths([false, true], 4).map(([repr, str, eq, lt]) => ({ repr, str, eq, lt }));
  const real = await each(all.flatMap((s) => SPECIAL_LINES.map((l) => `${specialCode(s)}\n\n${l}`)));
  expect(real.map((x) => x.replace(/0x[0-9a-f]+/g, "0x..."))).toEqual(all.flatMap(specialRun));
  expect(new Set(all.flatMap(specialGoals).filter(Boolean)).size).toBe(4);
});

describe("Stored, or worked out?", () => {
  it("follows Python on every path of three lines", async () => {
    for (const k of ["stored", "property"] as Keep[]) {
      const all = paths(FREE_LINES, 3);
      const real = await each(all.map((p) => `${freeCode(k)}\n${p.map((l) => `try:\n    ${l}\nexcept AttributeError as e:\n    print("AttributeError:", e)`).join("\n")}\nprint(park.bikes, park.free)`));
      expect(real).toEqual(all.map((p) => {
        let s = FREE_START;
        const out: string[] = [];
        for (const l of p) { const r = freeStep(k, s, l); s = r.state; if (r.error) out.push(r.error); }
        return [...out, `${list(s.bikes)} ${freeShown(k, s)}`].join("\n");
      }));
    }
  });
  it("can reach every goal", () => {
    const one = (k: Keep, l: FreeLine) => { const r = freeStep(k, FREE_START, l); return freeGoals(k, r.state, l, r.error); };
    expect(one("stored", "park.bikes.append(8)")).toContain("stale");
    expect(one("stored", "park.free = 99")).toContain("99");
    expect(one("property", "park.bikes.append(8)")).toContain("true");
    expect(one("property", "park.free = 99")).toContain("no");
  });
});

it("The switches of a dataclass do what Python does", async () => {
  const all = paths([false, true], 2);
  const real = await each(all.flatMap(([f, o]) => DATA_LINES.map((l) => `${dataCode(f, o)}\n${l}`)));
  expect(real).toEqual(all.flatMap(([f, o]) => dataRun(f, o)));
});
