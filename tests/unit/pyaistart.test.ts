import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import {
  atLeast, BOX_START, canImport, CASES, choosePath, DAYS, KINDS, learnCut, MESSAGES, mistakesOf, ODD_DAY, routeCounts, sortRight, venvStep, WAYS,
  type Box, type VenvAct,
} from "@/components/lesson/pyaistart";
import { runner } from "@/lib/runner";

const python = async (code: string) => {
  const r = await runner.run({ language: "python", code, stdin: "" });
  expect(r.status, r.stderr).toBe("ok");
  return r.stdout.trim();
};
const file = (f: string) => readFileSync(`content/python/ai/${f}`, "utf8");

describe("the cut (data-patterns-predictions)", () => {
  it("learns the same cut and mistakes as example.py", async () => {
    const out = await python(file("data-patterns-predictions/example.py"));
    expect(out).toContain(`by hand: cut 12 mistakes ${mistakesOf(DAYS, 12)}`);
    expect(out).toContain(`learned: cut ${learnCut(DAYS)} mistakes ${mistakesOf(DAYS, learnCut(DAYS))}`);
  });
  it("matches Python with the odd day added", async () => {
    const list = [...DAYS, ODD_DAY];
    const x = list.map((d) => d.x), y = list.map((d) => d.y);
    const out = await python(`${file("data-patterns-predictions/example.py").split("x = [5")[0]}x = ${JSON.stringify(x)}\ny = ${JSON.stringify(y)}\nc = learn(x, y)\nprint(c, mistakes(x, y, c))`);
    expect(out).toBe(`${learnCut(list)} ${mistakesOf(list, learnCut(list))}`);
    expect(mistakesOf(list, learnCut(list))).toBe(1);
  });
  it("counts the mistakes of every cut like the lesson's picture", async () => {
    const out = await python(file("data-patterns-predictions/demos/write-it.py"));
    const rows = out.split("\n").map((l) => l.trimEnd().split(" ").pop()!.length);
    const real = out.split("\n").map((l) => (l.split("#").length - 1));
    expect(real).toEqual(Array.from({ length: 11 }, (_, i) => mistakesOf(DAYS, 5 + i)));
    expect(rows.length).toBe(11);
  });
});

describe("the router (where-ai-is-used)", () => {
  it("counts like Python for several borders", async () => {
    const settings: [number, number][] = [[90, 10], [60, 40], [51, 50], [100, 0], [70, 30]];
    const out = await python(`scores = [97, 3, 55, 91, 12, 48, 99, 8, 72, 5]
really_spam = [1, 0, 1, 0, 0, 0, 1, 0, 1, 0]
for high, low in ${JSON.stringify(settings).replace(/\[(\d+),(\d+)\]/g, "($1, $2)")}:
    spam = inbox = person = wrong = 0
    for i in range(len(scores)):
        if scores[i] >= high:
            spam += 1
            if really_spam[i] == 0:
                wrong += 1
        elif scores[i] <= low:
            inbox += 1
            if really_spam[i] == 1:
                wrong += 1
        else:
            person += 1
    print(spam, inbox, person, wrong)`);
    const real = settings.map(([h, l]) => { const c = routeCounts(h, l); return `${c.spam} ${c.inbox} ${c.person} ${c.wrong}`; });
    expect(out.split("\n")).toEqual(real);
  });
  it("shows the lesson's example numbers", () => {
    expect(routeCounts(90, 10)).toMatchObject({ spam: 3, inbox: 3, person: 4 });
    expect(routeCounts(60, 40)).toMatchObject({ spam: 4, inbox: 4, person: 2 });
  });
  it("can make a person read nothing, and still be wrong", () => {
    const c = routeCounts(51, 50);
    expect(c.person).toBe(0);
    expect(c.wrong).toBeGreaterThan(0);
  });
});

describe("rule, learning or neither", () => {
  it("gives the same advice as example.py for all eight answers", async () => {
    const out = await python(`${file("ai-or-normal-program/example.py").split("jobs = [")[0]}
for r in (True, False):
    for e in (True, False):
        for o in (True, False):
            print(choose(r, e, o))`);
    const real: string[] = [];
    for (const r of [true, false]) for (const e of [true, false]) for (const o of [true, false]) real.push(choosePath(r, e, o));
    expect(out.split("\n")).toEqual(real);
    expect(new Set(real)).toEqual(new Set(WAYS));
  });
});

describe("kinds of learning", () => {
  it("has two cases of each kind", () => {
    for (const k of KINDS) expect(CASES.filter((c) => c.kind === k)).toHaveLength(2);
  });
  it("counts right choices", () => {
    expect(sortRight({})).toBe(0);
    expect(sortRight(Object.fromEntries(CASES.map((c, i) => [i, c.kind])))).toBe(CASES.length);
  });
});

describe("environments", () => {
  const run = (acts: VenvAct[]) => acts.reduce<Box>((b, a) => venvStep(b, a), BOX_START);
  it("installs into the system place without an active environment", () => {
    const b = run(["create", "install"]);
    expect(b).toMatchObject({ system: true, project: false });
    expect(canImport(b)).toBe(true);
    expect(canImport(venvStep(b, "activate"))).toBe(false);
  });
  it("needs an environment before it can be activated", () => expect(run(["activate"]).active).toBe(false));
  it("loses the import after deactivate", () => {
    const b = run(["create", "activate", "install"]);
    expect(canImport(b)).toBe(true);
    expect(canImport(venvStep(b, "deactivate"))).toBe(false);
  });
  it("keeps the same keys as the toy in the lesson", async () => {
    const out = await python(file("pip-and-environments/example.py"));
    expect(out).toContain("empty-project: nothing installed");
  });
});

describe("versions and messages", () => {
  const pairs: [string, string][] = [["1.26.4", "1.21"], ["1.9.0", "1.21"], ["1.21", "1.21.0"], ["2.0", "1.26.4"], ["1.21.0", "1.21.1"], ["1.0", "1.0.0"]];
  it("compares like the solution of compare-versions", async () => {
    const out = await python(`def as_numbers(text):
    numbers = [int(part) for part in text.split(".")]
    while len(numbers) < 3:
        numbers.append(0)
    return tuple(numbers)


for have, need in ${JSON.stringify(pairs).replace(/\[("[^"]+"),("[^"]+")\]/g, "($1, $2)")}:
    print(as_numbers(have) >= as_numbers(need))`);
    expect(out.split("\n")).toEqual(pairs.map(([h, n]) => (atLeast(h, n) ? "True" : "False")));
  });
  it("has unique messages, and three tempting fixes", () => {
    expect(new Set(MESSAGES.map((m) => m.id)).size).toBe(MESSAGES.length);
    expect(MESSAGES.filter((m) => m.tempting).map((m) => m.id)).toEqual(["managed", "permission", "tooold"]);
    for (const m of MESSAGES) expect(m.cause && m.fix && m.text).toBeTruthy();
  });
});
