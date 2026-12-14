import { describe, expect, it } from "vitest";
import { reached, simulate } from "@/components/lesson/loops";
import { bits, carryOut, printed, tinyRun } from "@/components/lesson/start";
import { codeOnly, grade } from "@/lib/content/grade";
import { readLesson } from "@/lib/content/load";
import { publicQuestion } from "@/lib/content/public";
import { searchItems } from "@/lib/content/search";
import { search } from "@/lib/content/search-match";
import { explainRun } from "@/lib/diagnostics/explain";
import { runner, type Language } from "@/lib/runner";
import { compareNote } from "@/lib/runner/judge";

const main = (body: string) => `#include <stdio.h>\nint main(void) {\n${body}\nreturn 0;\n}`;
const first = async (code: string, language: Language = "c", stdin = "") => explainRun(await runner.run({ language, code, stdin }))[0];

describe("beginner mistakes get the right explanation, on the right line", () => {
  const cases: [string, string, string, number?][] = [
    ["missing semicolon", main("int x = 5\nx++;"), "missing-semicolon", 3],
    ["unknown name", main("printf(\"%d\", speed);"), "undeclared-name", 3],
    ["loop variable after the loop", main("for (int i = 0; i < 3; i++);\n{ printf(\"%d\", i); }"), "undeclared-name", 4],
    ["misspelled printf", main("print(\"hi\");"), "unknown-function", 3],
    ["missing quote", main("printf(\"Good);\nprintf(\"Day\");"), "unclosed-quote", 3],
    ["misspelled header", "#include <stido.h>\nint main(void) { return 0; }", "missing-header", 1],
    ["missing parenthesis", main("printf(\"hi\";"), "unbalanced-parentheses", 3],
    ["missing brace", "#include <stdio.h>\nint main(void) {\nfor (int i = 0; i < 3; i++) {\nreturn 0;\n}", "unbalanced-braces"],
    ["scanf without &", main("int x = 0;\nscanf(\"%d\", x);"), "scanf-missing-ampersand", 4],
    ["wrong printf code", main("printf(\"%d\\n\", 2.5);"), "wrong-format", 3],
    ["= in a condition", main("int x = 1;\nif (x = 2) printf(\"a\");"), "assign-in-condition", 4],
    ["no starting value", main("int x;\nprintf(\"%d\", x);"), "uninitialized", 4],
    ["no main", "#include <stdio.h>\nint mian(void) { return 0; }", "no-main"],
    ["endless loop", main("int i = 1;\nwhile (i <= 5) { }"), "endless-loop"],
    ["endless printing", main("for (int i = 1; i <= 5; ) { printf(\"Note\\n\"); }"), "endless-loop"],
    ["division by zero", main("int a = 1, b = 0;\nprintf(\"%d\", a / b);"), "divide-by-zero", 4],
    ["array overrun", main("int a[3] = {1, 2, 3};\nfor (int i = 0; i <= 3; i++) printf(\"%d\", a[i]);"), "out-of-bounds", 4],
    ["int overflow", main("int a = 2147483647;\na = a + 1;\nprintf(\"%d\", a);"), "overflow", 4],
  ];
  for (const [name, code, mistake, line] of cases) it(name, async () => {
    const e = await first(code);
    expect(e?.mistake).toBe(mistake);
    if (line) expect(e.line).toBe(line);
  });
  it("Python errors", async () => {
    expect(await first("x = [1]\nprint(x[1])", "python")).toMatchObject({ mistake: "out-of-bounds", line: 2 });
    expect(await first("if True:\nprint(1)", "python")).toMatchObject({ mistake: "indentation", line: 2 });
  });
  it("clean code gets no remarks", async () => expect(await first(main('printf("ok");'))).toBeUndefined());
});

describe("questions", () => {
  const lesson = readLesson("c", "beginner", "for-loops")!;
  const ask = (id: string) => [...lesson.asks, ...lesson.check].find((q) => q.id === id)!;
  it("does not let the order of options give the answer away", () => {
    for (const q of [...lesson.asks, ...lesson.check]) {
      const p = publicQuestion(q);
      expect(Object.keys(p).sort().filter((k) => !["choices", "code", "id", "prompt", "type"].includes(k))).toEqual([]);
      if (q.type === "order") expect(p.choices!.map((c) => c.text)).not.toEqual([...q.lines, ...q.extra]);
    }
  });
  it("accepts equal answers and rejects wrong ones", () => {
    expect(grade(ask("fill-change"), " i  =  i+1 ").correct).toBe(true);
    expect(grade(ask("fill-change"), "i--").correct).toBe(false);
    expect(grade(ask("predict-basic"), "0 1 2 3 \n").correct).toBe(true);
    expect(grade(ask("predict-basic"), "0 1 2 3 4").correct).toBe(false);
    expect(grade(ask("open-guess"), "0")).toMatchObject({ correct: false, mistake: "while-runs-once" });
    expect(grade(ask("open-guess"), "banana").correct).toBe(false);
  });
  it("ignores loops that exist only in comments or text", () => {
    expect(codeOnly('// for (\n/* for ( */ printf("for (");')).not.toContain("for");
  });
});

it("names the kind of difference in the output", () => {
  expect(compareNote("1\n2\n3", "1\n2")).toContain("One line is missing");
  expect(compareNote("1\n2", "0\n1\n2")).toContain("one line too many");
  expect(compareNote("Open", "open")).toContain("capital letters");
  expect(compareNote("a", "")).toContain("printed nothing");
});

it("search finds what a student means", () => {
  const items = searchItems();
  const top = (t: string) => search(items, t)[0]?.title;
  expect(top("for loop")).toBe("for loops");
  expect(top("I want to learn Python")).toBe("Python");
  expect(top("c")).toBe("C");
  expect(top("c++")).toBe("C++");
  expect(search(items, "pointers").every((i) => /pointer/i.test(i.title))).toBe(true);
  expect(search(items, "the")).toEqual([]);
});

describe("the loop lab", () => {
  it("behaves like C", () => {
    expect(simulate(1, "<=", 5, 1)).toEqual({ values: [1, 2, 3, 4, 5], last: 6, cut: false, endless: false });
    expect(simulate(9, ">", 0, -4).values).toEqual([9, 5, 1]);
    expect(simulate(5, "<", 5, 1).values).toEqual([]);
    expect(simulate(1, ">", 0, 1).endless).toBe(true);
    expect(simulate(1, "<", 9, 0).endless).toBe(true);
    // Long is not the same as endless.
    expect(simulate(1, "<=", 100, 1)).toMatchObject({ cut: true, endless: false });
  });
  it("counts each goal once, and wants a second way for the second goal", () => {
    const first = reached({}, "a", simulate(1, "<=", 4, 1));
    expect(first).toEqual({ four: "a" });
    expect(reached(first, "a", simulate(1, "<=", 4, 1))).toEqual({ four: "a" });
    expect(reached(first, "b", simulate(0, "<", 4, 1))).toEqual({ four: "a", again: "b" });
    expect(reached({}, "c", simulate(4, ">", 0, -1))).toEqual({ four: "c", down: "c" });
    expect(reached({}, "d", simulate(1, "<", 1, 1))).toEqual({ none: "d" });
    expect(reached({}, "e", simulate(1, "<", 5, 0))).toEqual({ endless: "e" });
  });
});

describe("the parts of the first lessons", () => {
  it("the machine obeys the orders exactly, also the dangerous ones", () => {
    expect(carryOut(["card", "ask", "check", "pay"])).toMatchObject({ paid: false, good: true });
    expect(carryOut(["card", "ask", "pay", "check"])).toMatchObject({ paid: true, good: false });
    expect(carryOut(["card", "check", "ask", "pay"])).toMatchObject({ paid: false, good: false });
    expect(carryOut(["card", "ask", "check"]).good).toBe(false);
  });
  it("the small processor calculates and then stops", () => {
    expect(tinyRun(50, "Subtract", 5, 99)).toMatchObject({ screen: "45", over: true });
    expect(tinyRun(50, "Add", 2, 99).screen).toBe("52");
    expect(tinyRun(50, "Add", 2, 1)).toMatchObject({ hand: "", phase: "do", over: false });
  });
  it("letters become the right bits", () => expect([bits("A"), bits("a"), bits(" ")]).toEqual(["01000001", "01100001", "00100000"]));
  it("only \\n starts a new line", () => {
    expect(printed([false, false, false])).not.toContain("\n");
    expect(printed([true, true, true]).match(/\n/g)).toHaveLength(3);
  });
});
