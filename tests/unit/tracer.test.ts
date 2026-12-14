import { expect, it } from "vitest";
import { runner, type TraceStep, type TraceValue } from "@/lib/runner";

const trace = (language: "c" | "cpp" | "python", code: string, stdin = "") => runner.trace({ language, code, stdin });
const v = (s: TraceStep, name: string, frame = s.frames.length - 1) => s.frames[frame].vars.find((x) => x.name === name);
const items = (x?: TraceValue) => x?.children?.map((k) => k.value.text);

it("steps through a C loop with correct values", async () => {
  const t = await trace("c", `#include <stdio.h>
int main(void) {
    int total = 0;
    for (int i = 1; i <= 3; i++) {
        total += i;
    }
    printf("%d\\n", total);
    return 0;
}`);
  expect(t.end.kind).toBe("exit");
  expect(t.stdout).toBe("6\n");
  const body = t.steps.filter((s) => s.line === 5);
  expect(body.map((s) => v(s, "i")?.value.text)).toEqual(["1", "2", "3"]);
  expect(body.map((s) => v(s, "total")?.value.text)).toEqual(["0", "1", "3"]);
  expect(v(t.steps[0], "total")?.unset).toBe(true);
  expect(v(t.steps[0], "i")).toBeUndefined();
  const last = t.steps.at(-1)!;
  expect(t.stdout.slice(0, last.outLen)).toBe("6\n");
});

it("shows declared variables as unset until a value is stored", async () => {
  const t = await trace("c", `#include <stdio.h>
int main(void) {
    int x;
    int y = 1;
    x = 0;
    scanf("%d", &y);
    return x + y;
}`, "7");
  expect(v(t.steps.find((s) => s.line === 5)!, "x")?.unset).toBe(true);
  const after = t.steps.find((s) => s.line === 7)!;
  expect(v(after, "x")).toMatchObject({ value: { text: "0" } });
  expect(v(after, "x")?.unset).toBeUndefined();
  expect(v(after, "y")?.value.text).toBe("7");
});

it("follows recursion", async () => {
  const t = await trace("c", `int fact(int n) {
    if (n <= 1) return 1;
    return n * fact(n - 1);
}
int main(void) {
    int r = fact(4);
    return r == 24 ? 0 : 1;
}`);
  const deepest = t.steps.reduce((a, b) => (b.frames.length > a.frames.length ? b : a));
  expect(deepest.frames.map((f) => f.name)).toEqual(["main", "fact", "fact", "fact", "fact"]);
  expect(deepest.frames.slice(1).map((f) => f.vars[0].value.text)).toEqual(["4", "3", "2", "1"]);
  expect(v(t.steps.at(-1)!, "r")?.value.text).toBe("24");
});

it("stores the result of a call only when the line is finished", async () => {
  const t = await trace("c", `int twice(int x) {
    int y = x * 2;
    return y;
}
int main(void) {
    int n = twice(4);
    int m = twice(n);
    return n + m == 24 ? 0 : 1;
}`);
  const main = (s: (typeof t.steps)[number], name: string) => s.frames[0].vars.find((x) => x.name === name);
  for (const s of t.steps.filter((x) => x.frames.length > 1)) {
    const open = s.frames[0].line === 6 ? "n" : "m";
    expect(main(s, open)?.unset, `${open} at line ${s.line}`).toBe(true);
  }
  expect(main(t.steps.at(-1)!, "n")?.value.text).toBe("8");
  expect(main(t.steps.at(-1)!, "m")?.value.text).toBe("16");
  expect(main(t.steps.at(-1)!, "m")?.unset).toBeUndefined();
});

it("shows arrays and what pointers point at", async () => {
  const t = await trace("c", `int main(void) {
    int a[3] = {5, 6, 7};
    int *p = &a[1];
    *p = 60;
    char s[6] = "hello";
    return s[0] == 'h' ? 0 : 1;
}`);
  const last = t.steps.at(-1)!;
  expect(items(v(last, "a")?.value)).toEqual(["5", "60", "7"]);
  expect(v(last, "p")?.value.target).toBe(v(last, "a")?.value.children?.[1].value.addr);
  expect(v(last, "s")?.value.text).toBe('"hello"');
});

it("stops at the step limit and reports crashes", async () => {
  const long = await trace("c", "int main(void) {\n  int i = 0;\n  while (1) {\n    i++;\n  }\n}");
  expect(long.end.kind).toBe("step_limit");
  expect(long.steps.length).toBe(500);
  const crash = await trace("c", "int main(void) {\n  int *p = 0;\n  *p = 1;\n  return 0;\n}");
  expect(crash.end).toMatchObject({ kind: "crash" });
  expect(crash.end.message).toContain("Line 3");
});

it("does not wander into C++ library code", async () => {
  const t = await trace("cpp", `#include <iostream>
#include <string>
int main() {
    std::string name = "Asha";
    int n = 2;
    std::cout << name << n << std::endl;
    return 0;
}`);
  expect(t.stdout).toBe("Asha2\n");
  expect(t.steps.every((s) => s.line >= 3 && s.line <= 8)).toBe(true);
  expect(v(t.steps.at(-1)!, "n")?.value.text).toBe("2");
});

it("shows a C++ range loop the way it is written", async () => {
  const t = await trace("cpp", `int main() {
    int prices[] = {5, 6};
    int total = 0;
    for (int price : prices) {
        total += price;
    }
    return total == 11 ? 0 : 1;
}`);
  expect(t.steps.map((s) => s.line)).toEqual([2, 3, 4, 5, 4, 5, 4, 7, 8]);
  expect(t.steps.flatMap((s) => s.frames[0].vars.map((x) => x.name)).some((n) => n.startsWith("__"))).toBe(false);
  expect(t.steps.filter((s) => s.line === 5).map((s) => v(s, "price")?.value.text)).toEqual(["5", "6"]);
});

it("stops an endless loop that stands on one line", async () => {
  const t = await trace("c", "int main(void) {\n  while (1);\n}");
  expect(t.end.kind).toBe("step_limit");
});

it("steps through Python", async () => {
  const t = await trace("python", "nums = [1, 2]\ntotal = 0\nfor n in nums:\n    total += n\nprint(total)\n");
  expect(t.stdout).toBe("3\n");
  expect(t.steps.filter((s) => s.line === 4).map((s) => v(s, "n")?.value.text)).toEqual(["1", "2"]);
  expect((await trace("python", "x = 1\nprint(x / 0)")).end.message).toContain("Line 2: ZeroDivisionError");
});
