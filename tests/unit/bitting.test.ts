import { describe, expect, it } from "vitest";
import { bin8, bytesOf, FLAGS, hex2, move, operate, valueOf, type Move, type Op } from "@/components/lesson/bitting";
import { runner } from "@/lib/runner";

const run = (code: string) => runner.run({ language: "c", code, stdin: "" });

describe("formats", () => {
  it("writes a byte in binary and hex", () => {
    expect(bin8(45)).toBe("00101101");
    expect(hex2(45)).toBe("0x2D");
    expect(bin8(256 + 5)).toBe("00000101");
  });
});

describe("operators match C", () => {
  it("gives the same bytes as the real program", async () => {
    const cases: [number, number, Op][] = [[0x2d, 0x0f, "&"], [0x2d, 0x0f, "|"], [0x2d, 0x2d, "^"], [0x2d, 0, "~"], [0x2d, 0xff, "^"], [0x2d, 0xd2, "|"]];
    const body = cases.map(([a, b, op]) => `printf("%d ", (unsigned char)(${op === "~" ? `~${a}` : `${a} ${op} ${b}`}));`).join("\n");
    const r = await run(`#include <stdio.h>\nint main(void) {\n${body}\nreturn 0;\n}`);
    expect(r.stdout.trim()).toBe(cases.map(([a, b, op]) => operate(a, b, op)).join(" "));
  });
});

describe("status moves match C", () => {
  it("applies set, clear, toggle and assign like the real program", async () => {
    const moves: Move[] = ["set", "clear", "toggle", "assign"];
    const text: Record<Move, string> = { set: "|= m", clear: "&= ~m", toggle: "^= m", assign: "= m" };
    const lines: string[] = [];
    const want: number[] = [];
    for (const start of [0x05, 0x00, 0x0f]) {
      for (const f of FLAGS) {
        for (const m of moves) {
          lines.push(`{ unsigned char s = ${start}; unsigned char m = 1u << ${f.bit}; s ${text[m]}; printf("%d ", s); }`);
          want.push(move(start, f.bit, m));
        }
      }
    }
    const r = await run(`#include <stdio.h>\nint main(void) {\n${lines.join("\n")}\nreturn 0;\n}`);
    expect(r.stdout.trim()).toBe(want.join(" "));
  });
});

describe("byte order", () => {
  it("makes bytes in both orders and reads them back", () => {
    expect(bytesOf(258, 4, "big")).toEqual([0, 0, 1, 2]);
    expect(bytesOf(258, 4, "little")).toEqual([2, 1, 0, 0]);
    expect(valueOf([0, 0, 1, 2], "little")).toBe(33619968);
    expect(valueOf(bytesOf(0x12345678, 4, "big"), "big")).toBe(0x12345678);
    expect(valueOf(bytesOf(0xdeadbeef, 4, "little"), "little")).toBe(0xdeadbeef);
  });
  it("agrees with the memory dump of the real program (little endian)", async () => {
    const r = await run(`#include <stdio.h>\n#include <stdint.h>\nint main(void) {\nuint32_t a = 258, b = 0x12345678; uint16_t c = 1000;\nconst unsigned char *p = (const unsigned char *)&a, *q = (const unsigned char *)&b, *s = (const unsigned char *)&c;\nfor (int i = 0; i < 4; i++) printf("%d ", p[i]);\nfor (int i = 0; i < 4; i++) printf("%d ", q[i]);\nfor (int i = 0; i < 2; i++) printf("%d ", s[i]);\nreturn 0;\n}`);
    expect(r.stdout.trim()).toBe([...bytesOf(258, 4, "little"), ...bytesOf(0x12345678, 4, "little"), ...bytesOf(1000, 2, "little")].join(" "));
  });
  it("cuts a number that does not fit", () => {
    expect(bytesOf(1000000 % 65536, 2, "big")).toEqual([0x42, 0x40]);
  });
});

describe("the tracer shows the byte program", () => {
  it("steps through assemble with the right values", async () => {
    const code = `#include <stdio.h>\n#include <stdint.h>\nint main(void) {\n    const uint8_t arrived[4] = {0, 0, 1, 2};\n    uint32_t counter = 0;\n    for (int i = 0; i < 4; i++) {\n        counter = (counter << 8) | arrived[i];\n    }\n    printf("%u\\n", counter);\n    return 0;\n}`;
    const t = await runner.trace({ language: "c", code, stdin: "" });
    expect(t.end.kind).toBe("exit");
    const body = t.steps.filter((s) => s.line === 7);
    const val = (s: (typeof t.steps)[number]) => s.frames.at(-1)!.vars.find((v) => v.name === "counter")?.value.text;
    expect(body.map(val)).toEqual(["0", "0", "0", "1"]);
    expect(val(t.steps.find((x) => x.line === 9)!)).toBe("258");
  });
});
