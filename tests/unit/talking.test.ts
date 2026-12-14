import { describe, expect, it } from "vitest";
import { format, scan, SEATS, SIDES, twoCalls, twoNumbers, VALUES, type Form, type Seat } from "@/components/lesson/talking";
import { explainRun } from "@/lib/diagnostics/explain";
import { readLesson } from "@/lib/content/load";
import { runner } from "@/lib/runner";

const main = (body: string) => `#include <stdio.h>\nint main(void) {\n${body}\nreturn 0;\n}`;
const c = async (code: string, stdins = [""]) => (await runner.runMany("c", code, stdins)).map((r) => { expect(r.status, r.stderr).toBe("ok"); return r.stdout; });

describe("the format lab writes what real printf writes", () => {
  it("for every setting in the lab", async () => {
    const all: Form[] = VALUES.flatMap((value) => SIDES.flatMap((side) => Array.from({ length: 13 }, (_, width) => width).flatMap((width) =>
      (value.type === "double" ? [null, 0, 1, 2, 3, 4] : [null]).map((digits) => ({ value, side, width, digits })))));
    const [out] = await c(main(all.map((f) => `printf("${format(f).code}|\\n", ${f.value.text});`).join("\n")));
    const lines = out.split("\n");
    all.forEach((f, i) => expect(`${format(f).code} ${lines[i]}`).toBe(`${format(f).code} ${format({ ...f, side: f.width ? f.side : "right" }).shows}|`));
    expect(all.length).toBeGreaterThan(700);
  });
});

describe("the input labs read what real scanf reads", () => {
  const inputs = ["80 7\n", "80\n7\n", "  80   7\n", "abc\n", "12.5\n", "50x\n", "x50 3\n", "\n\n", "", " ", "-5 +6\n", "-x 5\n", "--5\n", "- 5\n", "-", "50\nB\n", "50 B\n", "50B\n", "2,5\n", "007 5\n", "12-3\n", "a b\n", "\n\nB\n", "0x1F\n", "+\n4\n", "fifty\n20\n", "  \n  9\n\n 8"];
  it("for every pair of seats", async () => {
    for (const a of SEATS) for (const b of SEATS) {
      const place = (s: Seat, n: string) => (s === "%d" ? `int ${n} = 777;` : `char ${n} = '~';`);
      const outs = await c(main(`${place(a, "x")} ${place(b, "y")}\nint p = scanf("${a}", &x);\nint q = scanf("${b}", &y);\nint rest = 0; while (getchar() != EOF) rest++;\nprintf("%d %d %d %d %d", p, x, q, y, rest);`), inputs);
      inputs.forEach((input, i) => {
        const [p, q] = twoCalls([a, b], input);
        const want = (s: Seat, r: typeof p | typeof q) => (r.got === 1 ? r.value : s === "%d" ? 777 : 126);
        expect(`${a}${b} ${JSON.stringify(input)}: ${outs[i]}`).toBe(`${a}${b} ${JSON.stringify(input)}: ${p.got} ${want(a, p)} ${q.got} ${want(b, q)} ${input.length - q.at}`);
      });
    }
  }, 60_000);
  it("moves forward one sign at a time, and more input does not change earlier moves", () => {
    for (const input of inputs.filter((x) => x.endsWith("\n"))) {
      const { moves } = twoNumbers(input);
      moves.forEach((m, i) => expect(m.at - (moves[i - 1]?.at ?? 0)).toBe(m.done ? 0 : 1));
      expect(twoNumbers(input + "3 4\n").moves.slice(0, moves.length)).toEqual(moves);
    }
  });
  it("does not pretend to know what happens with a number that is too big", () => expect(scan("%d", "99999999999\n")).toMatchObject({ got: 1, value: null }));
});

describe("messages for this module", () => {
  const first = async (body: string, stdin = "") => explainRun(await runner.run({ language: "c", code: main(body), stdin }))[0];
  it("names the mistake", async () => {
    expect(await first('int a = 1;\nprintf("%d %d\\n", a);')).toMatchObject({ mistake: "missing-value", line: 4 });
    expect(await first('int a = 1;\nprintf("%d\\n", a, a);')).toMatchObject({ mistake: "extra-value", line: 4 });
    expect(await first('printf("100%\\n");')).toMatchObject({ mistake: "single-percent", line: 3 });
    expect(await first('double a = 1;\nscanf("%f", &a);')).toMatchObject({ mistake: "wrong-format", line: 4 });
  });
});

describe("programs with an input box", () => {
  it("exist", () => {
    for (const id of ["printf", "scanf", "checking-input"]) {
      const l = readLesson("c", "beginner", id)!;
      for (const s of l.steps) for (const [, name] of s.mdx.matchAll(/<Talk name="([^"]+)"/g)) expect(name === "example" || name in l.demos, `${id}: ${name}`).toBe(true);
    }
  });
});
