import { describe, expect, it } from "vitest";
import { hang, HOOKS, LINES_PY, loadVans, nextSign, pyRound, reduce, roundGoals, signs, SWAP_LINES, swapGoals, vanGoals, whyNot, type Hooks } from "@/components/lesson/pycalculating";
import { runner } from "@/lib/runner";

const python = async (code: string) => {
  const r = await runner.run({ language: "python", stdin: "", code });
  expect(r.stderr).toBe("");
  return r.stdout.trimEnd().split("\n");
};
const upTo = (n: number) => Array.from({ length: n + 1 }, (_, i) => i);

it("loads the vans like the real / and // and %", async () => {
  const real = await python("for b in range(25):\n    for p in range(3, 9):\n        print(b / p, b // p, b % p)");
  const mine = upTo(24).flatMap((b) => [3, 4, 5, 6, 7, 8].map((p) => { const r = loadVans(b, p); return `${r.exact} ${r.full} ${r.left}`; }));
  expect(mine).toEqual(real);
  const reached = new Set(upTo(24).flatMap((b) => [3, 4, 5, 6, 7, 8].flatMap((p) => vanGoals(b, p).filter(Boolean))));
  expect(reached).toEqual(new Set(["even", "none", "most", "half"]));
});

describe("exchanging two values", () => {
  const programs = [...SWAP_LINES.map((a) => [a]), ...SWAP_LINES.flatMap((a) => SWAP_LINES.map((b) => [a, b])), ...SWAP_LINES.flatMap((a) => SWAP_LINES.flatMap((b) => SWAP_LINES.map((c) => [a, b, c])))];
  const play = (p: string[]) => p.reduce<Hooks | null>((h, x) => h && hang(h, x), HOOKS);
  it("gives what Python gives, for every program of up to three lines", async () => {
    const real = await python(`for p in ${JSON.stringify(programs.map((p) => p.join("\n")))}:\n    d = {"left": 42, "right": 7}\n    try:\n        exec(p, d)\n        print(d["left"], d["right"], d.get("spare", "-"))\n    except NameError:\n        print("NameError")`);
    expect(programs.map((p) => { const h = play(p); return h ? `${h.left} ${h.right} ${h.spare ?? "-"}` : "NameError"; })).toEqual(real);
  });
  it("sees the goals", () => {
    const goals = (...p: string[]) => swapGoals(play(p)!, p).filter(Boolean);
    expect(goals("left = right")).toEqual(["lost"]);
    expect(goals("spare = left", "left = right")).toEqual([]);
    expect(goals("spare = left", "left = right", "right = spare")).toEqual(["three"]);
    expect(goals("left, right = right, left")).toEqual(["one"]);
    expect(goals("spare = left", "left, right = right, left")).toEqual([]);
  });
});

it("rounds and cuts like the real round and int", async () => {
  const real = await python("for t in range(100):\n    print(round(t / 10), int(t / 10))");
  expect(upTo(99).map((t) => `${pyRound(t / 10)} ${Math.trunc(t / 10)}`)).toEqual(real);
  expect(roundGoals(2.5)).toContain("down");
  expect(roundGoals(3.5)).toContain("up");
  expect(roundGoals(0.5)).toContain("zero");
  expect(roundGoals(0.6)).not.toContain("zero");
});

describe("what Python calculates next", () => {
  const all = [...LINES_PY, "2 ** 3 ** 2", "2 * 3 + 4 * 5", "100 - (30 - 20)", "((2 + 3)) * 4 % 7", "7.5 // 2 - 1"];
  it("ends with the value that Python gives, and every step keeps that value", async () => {
    const every: string[] = [], ends: string[] = [];
    for (const line of all) {
      let t = signs(line);
      const steps = [t.join(" ")];
      while (t.length > 1) { t = reduce(t, nextSign(t)); steps.push(t.join(" ")); }
      every.push(steps.join("|")); ends.push(t[0]);
    }
    expect(await python(all.map((x) => `print(${x})`).join("\n"))).toEqual(ends);
    expect(await python(`for s in ${JSON.stringify(every)}:\n    print(len({float(eval(x)) for x in s.split("|")}))`)).toEqual(all.map(() => "1"));
  });
  it("calculates in the order in which Python really does it", async () => {
    // Numbers that write down every calculation.
    const spy = `log = []\nclass N:\n    def __init__(s, v): s.v = v\n${[["add", "+"], ["sub", "-"], ["mul", "*"], ["truediv", "/"], ["floordiv", "//"], ["mod", "%"], ["pow", "**"]].map(([n, op]) => `    def __${n}__(s, o):\n        log.append("${op}")\n        return N(s.v ${op} o.v)`).join("\n")}\n`;
    const real = await python(spy + all.map((x) => `log = []\n${x.replace(/\d+(\.\d+)?/g, "N($&)")}\nprint(" ".join(log))`).join("\n"));
    expect(all.map((line) => { let t = signs(line); const log: string[] = []; while (t.length > 1) { const i = nextSign(t); log.push(t[i]); t = reduce(t, i); } return log.join(" "); })).toEqual(real);
  });
  it("explains a wrong choice", () => {
    expect(whyNot(signs("20 + 40 / 2"), 1)).toContain("stronger");
    expect(whyNot(signs("100 - 30 - 20"), 3)).toContain("left to right");
    expect(whyNot(signs("(20 + 40) / 2"), 5)).toContain("parentheses");
    expect(whyNot(signs("2 * 3 + 4 * 5"), 5)).toContain("left to right");
  });
});
