import { describe, expect, it } from "vitest";
import { ARGUMENTS, type Argument, bind, BODIES, type Body, LINES, lookUp, nextIs, returned, returnProgram, scopeProgram, WALKS } from "@/components/lesson/pyfunctions";
import { runner } from "@/lib/runner";

const run = (code: string) => runner.run({ language: "python", stdin: "", code });

describe("Where does Python go?", () => {
  it("has the same steps, waiting calls and output as the real program", async () => {
    for (const w of WALKS) {
      const t = await runner.trace({ language: "python", code: w.code, stdin: "" });
      expect(t.steps.map((s) => ({ line: s.line, wait: s.frames.slice(0, -1).map((f) => f.line) }))).toEqual(w.steps.map((s) => ({ line: s.line, wait: [...s.wait] })));
      const r = await run(w.code);
      expect(r.stdout).toBe(w.steps.map((s) => s.out ?? "").join(""));
      expect(r.status).toBe(w.end === "done" ? "ok" : "runtime_error");
      if (w.end === "error") expect(r.stderr).toContain("NameError");
    }
  }, 30_000);
  it("accepts only the right line, and the right end", () => {
    const [one, , early] = WALKS;
    expect(nextIs(one, 0, 1)).toBe(true);
    expect(nextIs(one, 1, 2)).toBe(false);
    expect(nextIs(one, one.steps.length, "done")).toBe(true);
    expect(nextIs(one, 1, "done")).toBe(false);
    expect(nextIs(early, early.steps.length, "done")).toBe(false);
    expect(nextIs(early, early.steps.length, "error")).toBe(true);
  });
});

it("prints and gives back what real Python does, for every pair", async () => {
  for (const body of Object.keys(BODIES) as Body[]) for (let line = 0; line < LINES.length; line++) {
    const mine = returned(body, line), code = returnProgram(body, line);
    const r = await run(code);
    expect(r.stdout.trim().split("\n").filter(Boolean), code).toEqual(mine.shown);
    expect(r.status, code).toBe(mine.stops ? "runtime_error" : "ok");
    if (mine.stops) expect(r.stderr).toContain("TypeError");
    const back = await run(`${returnProgram(body, 1)}\nprint("back:", x)`);
    expect(back.stdout).toContain(`back: ${mine.back}\n`);
  }
}, 60_000);

it("gives values to parameters exactly like Python, for every call with up to four values", async () => {
  let calls: Argument[][] = [[]];
  const all: Argument[][] = [[]];
  for (let i = 0; i < 4; i++) { calls = calls.flatMap((c) => ARGUMENTS.map((a) => [...c, a])); all.push(...calls); }
  const r = await run(`def trip_price(minutes, rate=15, unlock=100):
    return f"{minutes} {rate} {unlock} {unlock + minutes * rate}"


for call in """${all.map((c) => c.join(", ")).join("\n")}""".split("\\n"):
    try:
        print(eval(f"trip_price({call})"))
    except (TypeError, SyntaxError) as e:
        m = str(e)
        print(type(e).__name__, "order" if "follows" in m else "repeated" if "repeated" in m else "double" if "multiple" in m else "many" if "positional arguments but" in m else "missing" if "missing" in m else m)
`);
  const mine = all.map((c) => { const b = bind(c); return b.ok ? `${b.values.minutes} ${b.values.rate} ${b.values.unlock} ${b.price}` : `${b.kind} ${b.why}`; });
  const real = r.stdout.trim().split("\n");
  expect(real).toHaveLength(all.length);
  // Two mistakes in one call: Python may name the other one first. The kind of error must still be the same.
  const kind = (s: string) => (s.startsWith("SyntaxError") ? "SyntaxError" : s);
  expect(real.map(kind)).toEqual(mine.map(kind));
  for (const c of all.filter((x) => x.length < 3)) expect(real[all.indexOf(c)]).toBe(mine[all.indexOf(c)]);
}, 30_000);

it("finds a name where Python finds it, in all 16 programs", async () => {
  for (let i = 0; i < 16; i++) {
    const p = { outside: !!(i & 1), parameter: !!(i & 2), before: !!(i & 4), after: !!(i & 8) };
    const code = scopeProgram(p), r = await run(code), mine = lookUp(p);
    expect(r.stdout.trim().split("\n").filter(Boolean).map(Number), code).toEqual(mine.shown);
    expect(r.stderr.trim().split("\n").at(-1)!.split(":")[0], code).toBe(mine.error ?? "");
    if (mine.error) expect(r.stderr.includes("in show"), code).toBe(mine.where === "function");
  }
}, 60_000);
