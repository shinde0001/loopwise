import { expect, it } from "vitest";
import { ALGOS, algoProgram, algoResult, type Algo, CAPTURES, captureProgram, captureResult, canStep, type Job, jobProgram, jobResult, JOBS, KINDS, ledger, LEDGER_START, ledgerList, ledgerProgram, type MapOrder, RULES, type Step, walk, WALK_START, walkProgram } from "@/components/lesson/cppicontainers";
import { runner } from "@/lib/runner";

const run = (code: string) => runner.run({ language: "cpp", stdin: "", code });
const firstError = (r: Awaited<ReturnType<typeof run>>) => r.diagnostics.find((d) => d.severity === "error")?.message ?? "";

it("accepts and refuses the same jobs as the compiler, for all 20 programs", async () => {
  for (const k of KINDS) for (const j of Object.keys(JOBS) as Job[]) {
    const mine = jobResult(k, j), r = await run(jobProgram(k, j));
    if (mine.refused) expect(r.status, `${k} ${j}`).toBe("compile_error");
    else expect(r, `${k} ${j}`).toMatchObject({ status: "ok", stdout: `${mine.out}\n`, diagnostics: [] });
  }
}, 180_000);

const walks: Step[][] = [
  ["show", "next", "next", "show"], ["end", "back", "show"], ["end", "show"], ["grow", "show"], ["next", "grow", "show"], ["grow", "begin", "show"],
  ["grow", "end", "back", "show"], ["grow", "end", "show"], ["grow", "next", "show"], ["next", "next", "next", "next", "show"], ["grow", "grow", "grow", "grow", "end", "show"],
  ["grow", "grow", "grow", "grow", "begin", "grow", "show"], ["grow", "begin", "grow", "show"], ["end", "back", "back", "show", "begin", "show"],
];
it("walks like the real program, and the memory check stops it where the lab says", async () => {
  for (const steps of walks) {
    let w = WALK_START;
    for (const s of steps) { expect(canStep(w, s), steps.join(" ")).toBe(true); w = walk(w, s); }
    const r = await run(walkProgram(steps));
    const lines = r.stdout.split("\n").filter(Boolean);
    expect(r.status, steps.join(" ")).toBe(w.stopped ? "runtime_error" : "ok");
    expect(lines.length, steps.join(" ")).toBe(w.out.length);
    w.out.forEach((x, i) => { if (x !== "?") expect(lines[i], steps.join(" ")).toBe(x); });
    if (w.stopped) expect(r.stderr, steps.join(" ")).toMatch(w.stopped === "freed" ? /heap-use-after-free/ : /heap-buffer-overflow/);
  }
}, 180_000);

it("sees, copies and refuses like the compiler, for all 12 lambdas", async () => {
  for (const c of CAPTURES) for (const counts of [false, true]) {
    const mine = captureResult(c, counts), r = await run(captureProgram(c, counts));
    if (mine.refused) expect(firstError(r), `${c} ${counts}`).toMatch({ limit: /‘limit’ is not captured/, calls: /‘calls’ is not captured/, copy: /read-only variable ‘calls’/ }[mine.refused]);
    else expect(r, `${c} ${counts}`).toMatchObject({ status: "ok", stdout: `${mine.out}\n`, diagnostics: [] });
  }
}, 180_000);

it("gives the same answers as the algorithms, for all 24 programs", async () => {
  for (const a of Object.keys(ALGOS) as Algo[]) for (const rule of RULES) {
    const r = await run(algoProgram(a, rule));
    expect(r, `${a} ${rule}`).toMatchObject({ status: "ok", stdout: `${algoResult(a, rule)}\n`, diagnostics: [] });
  }
}, 180_000);

const ledgers: MapOrder[][] = [[], ["read"], ["read", "size"], ["contains", "size"], ["at"], ["size", "at", "size"], ["add"], ["set", "add", "read"], ["set", "erase", "contains", "size"], ["read", "erase", "at"], ["erase", "size"], ["add", "at", "contains"]];
it("changes the map like the real program, with map and unordered_map", async () => {
  for (const orders of ledgers) for (const unordered of [false, true]) {
    const l = orders.reduce(ledger, LEDGER_START), r = await run(ledgerProgram(orders, unordered));
    if (l.stopped) { expect(r.status, orders.join(" ")).toBe("runtime_error"); expect(r.stderr).toMatch(/out_of_range/); expect(r.stdout).toBe(l.out.map((x) => `${x}\n`).join("")); }
    else expect(r, orders.join(" ")).toMatchObject({ status: "ok", stdout: [...l.out, ...ledgerList(l)].map((x) => `${x}\n`).join(""), diagnostics: [] });
  }
}, 240_000);
