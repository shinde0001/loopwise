import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { addF, AMOUNTS, CASES, casesRight, DIGITS, floatParts, forward, fromPicture, gapAfter, learnCut, mistakesOf, multiply, ODD_SLIP, pixels, PRICES, RULES, sigmoid, SLIPS, weightedSum } from "@/components/lesson/caistart";
import { runner } from "@/lib/runner";

const run = async (code: string) => {
  const r = await runner.run({ language: "c", code, stdin: "" });
  expect(r.status, r.stderr).toBe("ok");
  return r.stdout.trim();
};
const file = (f: string) => readFileSync(`content/c/ai/${f}`, "utf8");
const main = (body: string) => `#include <stdio.h>\n#include <math.h>\n#include <string.h>\nint main(void) {\n${body}\nreturn 0;\n}`;

describe("the cut", () => {
  it("learns the same cut as example.c", async () => {
    const out = await run(file("what-ai-is/example.c"));
    expect(out).toContain(`by hand: cut 12, mistakes ${mistakesOf(SLIPS, 12)}`);
    expect(out).toContain(`learned: cut ${learnCut(SLIPS)}, mistakes ${mistakesOf(SLIPS, learnCut(SLIPS))}`);
  });
  it("cannot be perfect with the thick 1", () => {
    const list = [...SLIPS, ODD_SLIP];
    expect(mistakesOf(list, learnCut(list))).toBe(1);
  });
});

describe("floats", () => {
  it("has the same bits, gaps and sums as C", async () => {
    const values = [0.5, 0.1, 0.625, 1000, 16777214, -1000];
    const out = await run(main(values.map((v) => `{ float v = ${v.toFixed(4)}f; unsigned u; memcpy(&u, &v, 4); float a = fabsf(v); printf("%u %.17g %.17g\\n", u, nextafterf(a, INFINITY) - a, v + 1.0f); }`).join("\n")));
    expect(out.split("\n").map((l) => l.split(" ").map(Number))).toEqual(values.map((v) => {
      const b = floatParts(v);
      return [parseInt(b.sign + b.exponent + b.fraction, 2), gapAfter(v), addF(v, 1)];
    }));
  });
  it("stands still at 16777216", () => expect(addF(16777216, 1)).toBe(16777216));
});

describe("weights and tables", () => {
  it("scores the pictures like write-it.c of matrix-multiply", async () => {
    const rows = (await run(file("matrix-multiply/demos/write-it.c"))).split("\n").slice(1).map((l) => l.trim().split(/\s+/).slice(2).map(Number));
    expect(rows).toEqual(DIGITS.map((d) => DIGITS.map((q) => weightedSum(fromPicture(d.rows), pixels(q.rows)))));
  });
  it("multiplies like example.c", async () => {
    const rows = (await run(file("matrix-multiply/example.c"))).split("\n").map((l) => l.split(": ")[1].split(" ").map(Number));
    expect(multiply(PRICES, AMOUNTS)).toEqual(rows);
    expect(multiply(AMOUNTS, PRICES)).toHaveLength(3);
    expect(multiply(PRICES, PRICES)).toBeNull();
  });
  it("lets the 7 win with one weight", () => {
    const one = Array(25).fill(0); one[0] = 1;
    expect(DIGITS.map((d) => weightedSum(one, pixels(d.rows)))).toEqual([0, 0, 1]);
  });
});

describe("one neuron", () => {
  it("squeezes like C", async () => {
    const zs = [-8, -3.5, -1.5, -0.5, 0, 0.5, 1, 2, 6];
    expect(await run(main(zs.map((z) => `printf("%.3f ", 1.0f / (1.0f + expf(-(${z.toFixed(1)}f))));`).join("\n")))).toBe(zs.map((z) => sigmoid(z).toFixed(3)).join(" "));
  });
  it("can do AND and OR, but never XOR", () => {
    expect(casesRight(1, 1, -1.5, "and")).toBe(4);
    expect(casesRight(1, 1, -0.5, "or")).toBe(4);
    let best = 0;
    for (let a = -4; a <= 4; a += 0.5) for (let b = -4; b <= 4; b += 0.5) for (let c = -4; c <= 4; c += 0.5) best = Math.max(best, casesRight(a, b, c, "xor"));
    expect(best).toBe(3);
    expect(RULES.and).toHaveLength(CASES.length);
  });
});

describe("the small network", () => {
  const values = (x: number[]) => { const r = forward(x); return [...r.hidden, ...r.p].map((v) => v.toFixed(2)); };
  it("gives the same numbers as example.c", async () => {
    const lines = (await run(file("a-small-network/example.c"))).split("\n");
    expect(lines.map((l) => l.match(/\d\.\d\d/g))).toEqual(DIGITS.map((d) => values(pixels(d.rows))));
    expect(DIGITS.map((d) => DIGITS[forward(pixels(d.rows)).best].label)).toEqual([0, 1, 7]);
  });
  it("agrees on white paper and on the 0 at the side", async () => {
    expect((await run(file("a-small-network/demos/blank-paper.c"))).split("\n")[0].match(/\d\.\d\d/g)).toEqual(values(Array(25).fill(0)).slice(2));
    expect((await run(file("a-small-network/demos/moved-zero.c"))).match(/\d\.\d\d/g)).toEqual(values(pixels(["###..", "#.#..", "#.#..", "#.#..", "###.."])).slice(2));
  });
  it("stays right with up to four changed pixels, as the lesson says", () => {
    let tried = 0;
    DIGITS.forEach((d, k) => {
      const x = pixels(d.rows);
      const go = (start: number, left: number) => {
        for (let i = start; i < 25; i++) {
          x[i] = 1 - x[i]; tried++;
          if (forward(x).best !== k) throw new Error(`the ${d.label} is read wrongly`);
          if (left > 1) go(i + 1, left - 1);
          x[i] = 1 - x[i];
        }
      };
      go(0, 4);
    });
    expect(tried).toBe(45825);
  });
});
