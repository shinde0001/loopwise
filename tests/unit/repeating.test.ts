import { describe, expect, it } from "vitest";
import { atTheTest, bothLoops, BUGS, checkSheet, CUSTOMERS, FAMILIES, gridCells, playRounds, SHEETS } from "@/components/lesson/repeating";
import { runner } from "@/lib/runner";

const print = async (body: string) => runner.run({ language: "c", stdin: "", code: `#include <stdio.h>\nint main(void) {\n${body}\nreturn 0;\n}` });

describe("You are the test", () => {
  const play = (balance: number, amount: number) => {
    let rounds = 0;
    for (;;) {
      const r = atTheTest(balance, amount, balance >= amount ? "in" : "out");
      expect(r.right).toBe(true);
      if (r.over) return { rounds, balance: r.balance };
      balance = r.balance; rounds++;
    }
  };
  it("plays the first three customers like the real program", async () => {
    for (const { balance, amount } of CUSTOMERS.slice(0, 3)) {
      const mine = play(balance, amount);
      const real = await print(`int balance = ${balance}; int amount = ${amount}; int rounds = 0;\nwhile (balance >= amount) { balance = balance - amount; rounds++; }\nprintf("%d %d", rounds, balance);`);
      expect(real.stdout).toBe(`${mine.rounds} ${mine.balance}`);
    }
  });
  it("refuses wrong answers and accepts 'never' only where nothing changes", () => {
    expect(atTheTest(30, 40, "in").right).toBe(false);
    expect(atTheTest(40, 40, "out").right).toBe(false);
    expect(atTheTest(100, 40, "never").right).toBe(false);
    expect(atTheTest(30, 40, "never").right).toBe(false);
    expect(atTheTest(100, 0, "never")).toEqual({ right: true, over: true, balance: 100 });
  });
});

it("do-while pays at least one note, exactly like the real loops", async () => {
  for (let left = -2; left <= 6; left++) {
    const real = await print(`int a = 0, b = 0, left = ${left};\nwhile (left > 0) { a++; left = left - 1; }\nleft = ${left};\ndo { b++; left = left - 1; } while (left > 0);\nprintf("%d %d", a, b);`);
    const mine = bothLoops(left);
    expect(real.stdout).toBe(`${mine.testFirst} ${mine.testLast}`);
  }
}, 30_000);

it("break and continue behave like the real words, in every setting", async () => {
  for (const word of ["break", "continue"] as const) for (const first of [true, false]) {
    const ask = `if (i == at) ${word};`;
    const real = await print(`for (int at = 1; at <= 6; at++) {\nfor (int i = 1; i <= 6; i++) {\n${first ? ask : ""}\nprintf("%d", i);\n${first ? "" : ask}\n}\nprintf("|");\n}`);
    expect(real.stdout).toBe([1, 2, 3, 4, 5, 6].map((at) => playRounds(at, word, first).printed.join("") + "|").join(""));
  }
  expect(playRounds(3, "break", true)).toEqual({ printed: [1, 2], rounds: 3 });
  expect(playRounds(3, "continue", true)).toEqual({ printed: [1, 2, 4, 5, 6], rounds: 6 });
}, 30_000);

it("the grid is filled row by row", async () => {
  expect(gridCells(3, 4)).toHaveLength(12);
  expect(gridCells(5, "row")).toHaveLength(15);
  const real = await print('for (int row = 1; row <= 3; row++) for (int box = 1; box <= row; box++) printf("%d,%d ", row, box);');
  expect(real.stdout.trim()).toBe(gridCells(3, "row").map((c) => `${c.row},${c.box}`).join(" "));
});

describe("trace tables", () => {
  it("hold what the program really does", async () => {
    for (const s of SHEETS) {
      // The same loop, with a printf at every test and at the end of every round.
      const code = s.code.replace(`while (${s.test}) {`, `while (printf("%d:", ${s.at}), ${s.test}) {`).replace(/\}$/, `printf("%d;", ${s.after});\n}`);
      expect((await print(code)).stdout).toBe(s.rows.map((r) => (r.after ? `${r.at}:${r.after};` : `${r.at}:`)).join(""));
      s.rows.forEach((r, i) => expect(r.test).toBe(i < s.rows.length - 1 ? "true" : "false"));
    }
  });
  it("are checked cell by cell, and spare rows must stay empty", () => {
    const empty = { at: "", test: "", after: "" };
    const full = [...SHEETS[0].rows, empty];
    expect(checkSheet(full, SHEETS[0].rows).every((r) => r.at && r.test && r.after)).toBe(true);
    const oneRoundTooMany = [...SHEETS[0].rows.slice(0, 3), { at: "4", test: "true", after: "20" }, { at: "5", test: "false", after: "" }];
    expect(checkSheet(oneRoundTooMany, SHEETS[0].rows).slice(3)).toEqual([{ at: true, test: false, after: false }, { at: false, test: false, after: true }]);
  });
});

it("every program of the bug hunt really does what it says", async () => {
  const out: Record<string, string> = { A: "Note 1\nNote 2\nNote 3\nNote 4\n", B: "3\n", C: "Note 4\n", E: "0\n" };
  for (const b of BUGS) {
    const r = await print(b.code);
    if (b.name === "D") expect(r.status).toBe("output_limit");
    else expect(r.stdout).toBe(out[b.name]);
    expect(FAMILIES[b.family]).toBeTruthy();
  }
  expect(new Set(BUGS.map((b) => b.family)).size).toBe(FAMILIES.length);
}, 30_000);
