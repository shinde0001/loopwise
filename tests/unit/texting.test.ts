import { describe, expect, it } from "vitest";
import { cardStart, CARD, COPY_NAMES, copyInto, END, endCells, MAP_START, obey, POINTER_ORDERS, readText, TOOLS } from "@/components/lesson/texting";
import { explainRun } from "@/lib/diagnostics/explain";
import { runner } from "@/lib/runner";

const main = (body: string) => `#include <stdio.h>\n#include <string.h>\nint main(void) {\n${body}\nreturn 0;\n}`;
const run = (body: string, stdin = "") => runner.run({ language: "c", code: main(body), stdin });
const list = (cells: readonly string[]) => `{${cells.map((c) => (c === END ? "0" : `'${c}'`)).join(", ")}}`;

it("printf stops at the end mark like the real one, for every set of marks", async () => {
  const all = Array.from({ length: 64 }, (_, n) => endCells(new Set([0, 1, 2, 3, 4, 5].filter((i) => n & (1 << i)))));
  // One array holds both names, so that the real program stays inside its own memory.
  const r = await run(all.map((c) => `{ char memory[11] = ${list(c)}; printf("%s\\n", memory); }`).join("\n"));
  expect(r.stdout.split("\n").slice(0, 64)).toEqual(all.map(readText));
  expect(readText(endCells(new Set()))).toBe("Nora!!4711");
});

it("the overflow lab copies like strcpy and snprintf", async () => {
  for (const name of COPY_NAMES) for (const tool of TOOLS) {
    const copy = tool === "strcpy" ? `strcpy(memory, "${name}");` : `int n = snprintf(memory, 5, "%s", "${name}"); printf("%d ", n);`;
    const r = await run(`char memory[10] = ${list(cardStart())};\n${copy}\nprintf("%s|%s", memory, &memory[5]);`);
    const cells = copyInto(cardStart(), name, tool);
    expect(r.stdout).toBe(`${tool === "strcpy" ? "" : `${name.length} `}${readText(cells)}|${readText(cells.slice(CARD))}`);
  }
}, 60_000);

it("the map of memory obeys like real pointers", async () => {
  const orders = POINTER_ORDERS.slice(0, 5);
  const ways = orders.flatMap((a) => orders.flatMap((b) => orders.map((c) => [a, b, c])));
  const r = await run(ways.map((w) => `{ int left = 10; int right = 99; int *p = &left;\n${w.join("\n")}\nprintf("%d %d %d\\n", left, right, *p); }`).join("\n"));
  expect(r.stdout.trim().split("\n")).toEqual(ways.map((w) => { const m = w.reduce((x, o) => obey(x, o)!, MAP_START); return `${m.left} ${m.right} ${m[m.p!]}`; }));
  expect(obey(obey(MAP_START, "p = NULL;")!, "*p = 5;")).toBeNull();
});

describe("messages for this module", () => {
  const cases: [string, string, string][] = [
    ["array-assign", 'char n[9] = "Nora";\nn = "Ben";\nprintf("%s", n);', ""],
    ["text-no-room", 'char n[3] = "Nora";\nn[2] = 0;\nprintf("%s", n);', ""],
    ["text-compare", 'char n[9] = "Nora";\nif (n == "Nora") { printf("same"); }', ""],
    ["array-ampersand", 'char n[9] = "";\nscanf("%8s", &n);\nprintf("%s", n);', "Nora"],
    ["address-as-value", 'int a = 1;\nint *p = &a;\nprintf("%d", p);', ""],
    ["pointer-type", "double d = 1;\nint *p = &d;\n(void)p;", ""],
    ["star-needs-pointer", 'int a = 1;\n*a = 2;\nprintf("%d", a);', ""],
    ["null-pointer", 'int *p = NULL;\nprintf("%d", *p);', ""],
    ["dangling", 'int *p = NULL;\n{ int a = 5; p = &a; }\nprintf("%d", *p);', ""],
    ["out-of-bounds", 'char n[10] = "";\nscanf("%s", n);\nprintf("%s", n);', "Alexander-Maximilian"],
  ];
  for (const [mistake, body, stdin] of cases) it(mistake, async () => expect(explainRun(await run(body, stdin))[0]?.mistake).toBe(mistake));
});
