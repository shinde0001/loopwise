import { describe, expect, it } from "vitest";
import { narrate } from "@/components/Machine";
import { codeOnly } from "@/lib/content/grade";
import { explainRun } from "@/lib/diagnostics/explain";
import { runner } from "@/lib/runner";

const trace = (code: string, stdin = "") => runner.trace({ language: "python", code, stdin });
const told = async (code: string) => { const t = await trace(code); return t.steps.map((_, i) => narrate(t.steps, i, t.stdout)).slice(1); };

describe("the step view for Python", () => {
  it("says that a name got a new value, not that it disappeared", async () => {
    const say = await told("total = 1\ntotal = total + 4\nname = 'Mira'\nprint(name)\n");
    expect(say[0]).toBe("total is now 1. Next: line 2.");
    expect(say[1]).toBe("total changed from 1 to 5. Next: line 3.");
    expect(say.join(" ")).not.toContain("no longer exists");
  });
  it("follows lists and dictionaries as they grow and shrink", async () => {
    const say = (await told("a = [4]\na.append(7)\na[0] = 1\na.pop()\nages = {'Tomas': 3}\nages['Mira'] = 9\nages['Mira'] = 8\nprint(a)\n")).map((s) => s.split(" Next")[0]);
    expect(say).toEqual(["a now has its first values.", "a[1] is new: 7.", "a[0] changed from 4 to 1.", "a now has 1 item.", "ages now has its first values.", "ages['Mira'] is new: 9.", "ages['Mira'] changed from 9 to 8."]);
  });
  it("knows when two names share one list", async () => {
    const t = await trace("a = [1]\nb = a\nc = [1]\nprint(b)\n");
    const [a, b, c] = t.steps.at(-1)!.frames[0].vars;
    expect(a.value.same).toBe(b.value.same);
    expect(a.value.same).not.toBe(c.value.same);
  });
  it("shows function calls, and hides the inside of comprehensions", async () => {
    const t = await trace("def double(n):\n    r = n * 2\n    return r\nx = double(4)\ny = [i for i in range(3)]\nprint(x, y)\n");
    expect(t.steps.some((s) => s.frames.at(-1)!.name === "double")).toBe(true);
    expect(t.steps.every((s) => s.frames.every((f) => !/^</.test(f.name)))).toBe(true);
    expect(t.stdout).toBe("8 [0, 1, 2]\n");
  });
});

it("explains typical mistakes, with the right line", async () => {
  const cases: [string, string, number][] = [
    ["x = 1\nprint(x / 0)", "divide-by-zero", 2], ["print(hello)", "undeclared-name", 1], ["if True\n    print(1)", "missing-colon", 1],
    ["if True:\nprint(1)", "indentation", 2], ["x = 1\n  y = 2", "indentation", 2], ["print('hi)", "unclosed-quote", 1], ["x = (1\ny = 2", "missing-paren", 1], ["x = 1)", "extra-paren", 1],
    ["x = 5\nif x = 5:\n    print(x)", "assign-in-condition", 2], ["print 'hi'", "print-parens", 1], ["5 = x", "assign-direction", 1], ["return 3", "return-outside", 1], ["break", "break-outside", 1],
    ["a = [1]\nprint(a[1])", "out-of-bounds", 2], ["d = {}\nprint(d['a'])", "missing-key", 2], ["print('a' + 1)", "wrong-type", 1], ["print('5' > 3)", "compare-types", 1],
    ["def f(a):\n    return a\nprint(f())", "wrong-arguments", 3], ["s = 'abc'\ns[0] = 'x'", "immutable", 2], ["print = 3\nprint(1)", "not-a-function", 2], ["x = 5\nprint(x[0])", "not-a-list", 2],
    ["a = [2, 1].sort()\na.append(3)", "none-value", 2], ["a = 'x'\na.append(3)", "no-such-method", 2], ["int('abc')", "bad-number", 1], ["a, b = [1]", "unpack", 1], ["input()", "no-input", 1],
    ["def f(n):\n    return f(n)\nf(1)", "endless-recursion", 2], ["import nothing_here", "no-module", 1], ["open('x.txt')", "no-file", 1], ["n = 1\ndef f():\n    n = n + 1\nf()", "local-before-value", 3], ["assert 1 > 2", "assertion-failed", 1],
  ];
  const got: unknown[] = [];
  // Ten at a time: the runner refuses a longer queue.
  for (let i = 0; i < cases.length; i += 10) got.push(...await Promise.all(cases.slice(i, i + 10).map(async ([code]) => { const e = explainRun(await runner.run({ language: "python", code, stdin: "" }))[0]; return [code, e?.mistake, e?.line]; })));
  expect(got).toEqual(cases);
}, 60_000);

it("reads Python code without its comments and texts, but keeps divisions and the values in an f-string", () => {
  const plain = codeOnly("x = 7 // 2 # for\ns = 'for' + \"\"\"\nwhile\n\"\"\"\nprint(f\"{x * 2} for\")", "python");
  expect(plain).toContain("7 // 2");
  expect(plain).toContain("x * 2");
  expect(plain).not.toMatch(/for|while/);
});
