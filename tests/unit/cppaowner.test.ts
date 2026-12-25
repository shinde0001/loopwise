import { expect, it } from "vitest";
import { ARGS, TIME_UNITS, TIME_VALUES, TIME_WAYS, timeProgram, timeRun, type TimeUnit, type TimeValue, PIPE_STEPS, PIPE_MAX, pipeProgram, pipeRun, type PipeStep, chooseStore, VIEW_OPS, VIEW_START, viewAllowed, viewProgram, viewRun, viewStep, VARIANT_ASKS, VARIANT_HOLDS, variantProgram, variantRun, CONST_SOURCES, CONST_USES, constProgram, constRun, WATCH_ACTIONS, watchProgram, watchRun, SENSOR_OWNERS, SENSOR_PATHS, sensorProgram, sensorRun, FIVE_ACTIONS, KEY_LINES, keyProgram, keyRun, FIVE_ROWS, type Five, fiveProgram, fiveRun, fiveWarns, storeProgram, storeValue, VERSIONS, type Version } from "@/components/lesson/cppaowner";
import { explainRun } from "@/lib/diagnostics/explain";
import { runner } from "@/lib/runner";

const run = (code: string) => runner.run({ language: "cpp", stdin: "", code });
const subsets = <T,>(all: readonly T[]) => all.reduce<T[][]>((acc, x) => [...acc, ...acc.map((s) => [...s, x])], [[]]).filter((s) => s.length);

it("chooses the same store as the compiler, for all 42 programs", async () => {
  for (const on of subsets<Version>(VERSIONS)) for (const a of ARGS) {
    const mine = chooseStore(a, on), r = await run(storeProgram(a, on));
    if (mine) expect(r, storeProgram(a, on)).toMatchObject({ status: "ok", stdout: `${mine} gets ${storeValue(a)}\n`, diagnostics: [] });
    else expect(r.status, storeProgram(a, on)).toBe("compile_error");
  }
}, 240_000);

it("the five functions behave as with the real compiler", async () => {
  const states = ["not written", "written"] as const, cases: Five[] = [];
  for (const a of states) for (const b of states) for (const c of states) for (const d of states) cases.push({ "copy constructor": a, "copy assignment": b, "move constructor": c, "move assignment": d });
  for (const r of FIVE_ROWS) cases.push({ "copy constructor": "written", "copy assignment": "written", "move constructor": "not written", "move assignment": "not written", [r]: "= delete" });
  for (const f of cases) for (const act of FIVE_ACTIONS) {
    const code = fiveProgram(f, act), r = await run(code), out = fiveRun(f, act);
    if (out === null) { expect(r.status, code).toBe("compile_error"); continue; }
    expect(r.status, code).toBe("ok");
    expect(r.stdout, code).toBe(out);
    expect(r.diagnostics.some((d) => /deprecated/.test(d.message)), code).toBe(fiveWarns(f, act));
  }
}, 600_000);

it("accepts and refuses the key lines as the compiler does", async () => {
  for (const l of KEY_LINES) {
    const r = await run(keyProgram(l.line)), out = keyRun(l);
    if (out === null) expect(r.status, l.line).toBe("compile_error");
    else expect(r, l.line).toMatchObject({ status: "ok", stdout: out, diagnostics: [] });
  }
}, 120_000);

it("closes, forgets and crashes as the real program does, for all 9 owners and paths", async () => {
  for (const o of SENSOR_OWNERS) for (const p of SENSOR_PATHS) {
    const code = sensorProgram(o, p), r = await run(code), mine = sensorRun(o, p);
    if (mine.crash) { expect(r.status, code).toBe("runtime_error"); expect(explainRun(r)[0]?.mistake).toBe("bad-free"); }
    else expect(r, code).toMatchObject({ status: "ok", stdout: mine.out, diagnostics: [] });
  }
}, 120_000);

it("counts owners and watchers as the real shared_ptr does", async () => {
  let seed = 7;
  const pick = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return WATCH_ACTIONS[seed % WATCH_ACTIONS.length]; };
  for (let round = 0; round < 8; round++) {
    const acts = Array.from({ length: 14 }, pick), r = await run(watchProgram(acts));
    expect(r, acts.join(" ")).toMatchObject({ status: "ok", stdout: watchRun(acts), diagnostics: [] });
  }
}, 120_000);

it("accepts and refuses constants as the compiler does, for all 20 programs", async () => {
  for (const s of CONST_SOURCES) for (const u of CONST_USES) {
    const code = constProgram(s, u), r = await run(code), out = constRun(s, u);
    if (out === null) expect(r.status, code).toBe("compile_error");
    else expect(r, code).toMatchObject({ status: "ok", stdout: out, diagnostics: [] });
  }
}, 120_000);

it("answers like the real std::variant, for all 18 programs", async () => {
  for (const h of VARIANT_HOLDS) for (const a of Object.keys(VARIANT_ASKS) as (keyof typeof VARIANT_ASKS)[]) {
    const code = variantProgram(h, a), r = await run(code), out = variantRun(h, a);
    if (out === null) { expect(r.status, code).toBe("runtime_error"); expect(explainRun(r)[0]?.mistake).toBe("uncaught-exception"); }
    else expect(r, code).toMatchObject({ status: "ok", stdout: out, diagnostics: [] });
  }
}, 120_000);

it("moves the window as the real string_view does", async () => {
  let seed = 3;
  const pick = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return VIEW_OPS[seed % VIEW_OPS.length]; };
  for (let round = 0; round < 8; round++) {
    let v = VIEW_START; const ops: (typeof VIEW_OPS)[number][] = [];
    while (ops.length < 12) { const o = pick(); if (viewAllowed(v, o)) { ops.push(o); v = viewStep(v, o); } }
    expect(await run(viewProgram(ops)), ops.join(" ")).toMatchObject({ status: "ok", stdout: viewRun(ops), diagnostics: [] });
  }
}, 120_000);

it("pipelines give what the real ranges give", async () => {
  const all = Object.keys(PIPE_STEPS) as PipeStep[], cases: PipeStep[][] = [[]];
  for (const a of all) for (const b of all) cases.push([a, b]);
  let seed = 7;
  const pick = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return all[seed % all.length]; };
  for (let i = 0; i < 10; i++) cases.push(Array.from({ length: PIPE_MAX - (i % 2) }, pick));
  for (const s of cases) expect(await run(pipeProgram(s)), s.join(" | ")).toMatchObject({ status: "ok", stdout: pipeRun(s), diagnostics: [] });
}, 600_000);

it("converts durations as the real std::chrono does, for all 80 programs", async () => {
  for (const u of Object.keys(TIME_UNITS) as TimeUnit[]) for (const v of Object.keys(TIME_VALUES) as TimeValue[]) for (const w of TIME_WAYS) {
    const code = timeProgram(u, v, w), r = await run(code), x = timeRun(u, v, w);
    if (x === null) expect(r.status, code).toBe("compile_error");
    else expect(r, code).toMatchObject({ status: "ok", stdout: `${x}\n`, diagnostics: [] });
  }
}, 600_000);
