import { describe, expect, it } from "vitest";
import { feeResult, move, nameVerdict, stored, wrap } from "@/components/lesson/storing";
import { explainRun } from "@/lib/diagnostics/explain";
import { runner } from "@/lib/runner";

const main = (body: string) => `#include <stdio.h>\nint main(void) {\n${body}\nreturn 0;\n}`;
const first = async (code: string) => explainRun(await runner.run({ language: "c", code, stdin: "" }))[0];

describe("mistakes with variables get the right explanation", () => {
  const cases: [string, string, string, number?][] = [
    ["number on the left", main("int b = 1;\n240 = b;"), "assign-direction", 4],
    ["created twice", main("int b = 1;\nint b = 2;\nprintf(\"%d\", b);"), "declared-twice", 4],
    ["space in a name", main("int my balance = 5;"), "declaration-form", 3],
    ["no semicolon after the name", main("int f\nf = 3;"), "declaration-form"],
    ["digit at the front", main("int 2cards = 5;"), "bad-name", 3],
    ["keyword as a name", main("int return = 5;"), "bad-name", 3],
    ["comma in a number", main("double p = 19,99;\nprintf(\"%f\", p);"), "number-form", 3],
    ["const changed", main("const int f = 2;\nf = 3;\nprintf(\"%d\", f);"), "const-changed", 4],
    ["double quotes for a char", main("char c = \"A\";\nprintf(\"%c\", c);"), "char-quotes", 3],
    ["int runs over", main("int v = 2147483647;\nv = v + 1;\nprintf(\"%d\", v);"), "overflow", 4],
  ];
  for (const [name, code, mistake, line] of cases) it(name, async () => {
    const e = await first(code);
    expect(e?.mistake).toBe(mistake);
    if (line) expect(e.line).toBe(line);
  });
});

/** The labs must do what real C does. */
describe("the labs agree with the real compiler", () => {
  const c = async (body: string) => (await runner.run({ language: "c", code: main(body), stdin: "" })).stdout;
  it("types", async () => {
    for (const n of ["19.99", "0.5", "-7.9", "100000.1", "16777217", "0.1"]) {
      expect(stored(n, "int").shows, n).toBe(await c(`int x = ${n}; printf("%d", x);`));
      expect(Number(stored(n, "float").shows), n).toBeCloseTo(Number(await c(`float x = ${n}; printf("%.12f", x);`)), 11);
    }
    expect(stored("65", "char").shows).toBe(await c('char x = 65; printf("%c", x);'));
    expect(stored("0.5", "float").goals).toEqual(["exact"]);
    expect(stored("0.1", "float").goals).toEqual(["off"]);
    expect(stored("19,99", "int").shows).toBe("");
  });
  it("the counter with eight lights", async () => {
    for (const [v, by] of [[255, 1], [250, 10], [0, -1], [3, 1]]) expect(String(wrap(v, by))).toBe(await c(`unsigned char x = ${v}; x = x + ${by}; printf("%d", x);`));
  });
});

it("every goal of the memory lab can be reached", () => {
  const start = { balance: 240, amount: 50 };
  expect(move(move(start, 0), 0).balance).toBe(140);
  expect(move(start, 3)).toEqual({ balance: 50, amount: 50 });
  expect(move(move(start, 2), 0).balance).toBe(0);
});

it("the fee must change in three places and nowhere else", () => {
  expect(feeResult(new Set([0, 1, 3])).good).toBe(true);
  expect(feeResult(new Set([0, 1])).missed).toHaveLength(1);
  expect(feeResult(new Set([0, 1, 2, 3])).wrong).toEqual(["the minutes to wait"]);
});

it("names are judged like C does, and then like a colleague does", async () => {
  for (const n of ["2cards", "card number", "card-number", "double", "cards", "card_number", "x", "Return"]) {
    const compiles = (await runner.run({ language: "c", code: main(`int ${n} = 3;`), stdin: "" })).status === "ok";
    expect(nameVerdict(n).kind !== "refused", n).toBe(compiles);
  }
  expect(nameVerdict("card_count").kind).toBe("good");
  expect(nameVerdict("tmp").kind).toBe("poor");
  expect(nameVerdict("").kind).toBe("empty");
});
