import { describe, expect, it } from "vitest";
import {
  ASK_TOOLS, askProgram, askSays, BORROW_TIME_CASES, CAPTURE_CASES, type CaseRsi, departCalls, departProgram, DEPART_EVERY,
  LIFETIME_CASES, NEXT_LIST, nextProgram, nextSays, PIPE_STEPS, type PipeStep, pipeChain, pipeRun, VIEW_CASES,
} from "@/components/lesson/rsiiter";
import { runner } from "@/lib/runner";

const run = (code: string, stdin = "") => runner.run({ language: "rust", code, stdin });
const errors = (r: Awaited<ReturnType<typeof run>>) => r.diagnostics.filter((d) => d.severity === "error").map((d) => d.message);

describe("the case labs", () => {
  for (const [name, cases] of [["capture", CAPTURE_CASES], ["borrow time", BORROW_TIME_CASES], ["lifetime", LIFETIME_CASES], ["view", VIEW_CASES]] as const) {
    it(`${name}: every case behaves as the lab says`, async () => {
      for (const c of cases as readonly CaseRsi[]) {
        const r = await run(c.code);
        if (c.says) { expect([c.id, r.status]).toEqual([c.id, "compile_error"]); expect([c.id, errors(r)[0]]).toEqual([c.id, expect.stringContaining(c.says)]); }
        else { expect([c.id, r.status, r.stdout]).toEqual([c.id, "ok", c.shows]); expect([c.id, r.diagnostics]).toEqual([c.id, []]); }
      }
    }, 300_000);
  }
});

describe("the next lab", () => {
  it("shows what next() really gives, also after the end", async () => {
    const calls = NEXT_LIST.length + 3;
    const r = await run(nextProgram(calls));
    expect(r.diagnostics).toEqual([]);
    expect(r.stdout).toBe(Array.from({ length: calls }, (_, k) => nextSays(k) + "\n").join(""));
  }, 60_000);
});

describe("the pipe lab", () => {
  it("gives the result of the real chain for every chain of up to three steps", async () => {
    const names = Object.keys(PIPE_STEPS) as PipeStep[];
    const chains: PipeStep[][] = [[]];
    for (let n = 0; n < 3; n++) for (const c of chains.filter((x) => x.length === n)) for (const s of names) chains.push([...c, s]);
    chains.push(["filter", "map", "take", "skip"], ["skip", "take", "map", "filter"], ["map", "filter", "skip", "take"]);
    const all = chains.flatMap((c) => [false, true].map((rev) => ({ c, rev })));
    const code = `fn main() {\n    let trips: Vec<u32> = vec![120, 45, 210, 98, 101, 30];\n${all.map(({ c, rev }) => `    println!("{:?}", ${pipeChain(c, rev).replace("trips.", "trips.clone().")}.collect::<Vec<u32>>());\n`).join("")}}\n`;
    const r = await run(code);
    expect(r.diagnostics).toEqual([]);
    expect(r.stdout).toBe(all.map(({ c, rev }) => `[${pipeRun(c, rev).out.join(", ")}]\n`).join(""));
  }, 120_000);
  it("never says that a collected trip was not asked", () => {
    for (const c of [["take"], ["filter", "take"], ["take", "filter"]] as PipeStep[][]) {
      const r = pipeRun(c, false);
      expect(r.story.filter((s) => s.said.startsWith("collected")).length).toBe(r.out.length);
    }
  });
});

describe("the consume lab", () => {
  it("shows what each question really gives, on four trips and on none", async () => {
    for (const empty of [false, true]) {
      const lines = ASK_TOOLS.map((t) => `    println!("{:?}", ${t.code});\n`).join("");
      const r = await run(askProgram(ASK_TOOLS[0].code, empty).replace(/    println!.*\n/, lines));
      expect(r.diagnostics).toEqual([]);
      expect(r.stdout).toBe(ASK_TOOLS.map((t) => askSays(t.id, empty) + "\n").join(""));
    }
  }, 60_000);
  it("shows a program that runs as it stands", async () => {
    const r = await run(askProgram(ASK_TOOLS[4].code, true));
    expect([r.status, r.stdout]).toEqual(["ok", `${askSays("find", true)}\n`]);
  }, 60_000);
});

describe("the departures lab", () => {
  it("shows the real fields and results of next()", async () => {
    for (const every of DEPART_EVERY) {
      const r = await run(departProgram(every, 8));
      expect(r.diagnostics).toEqual([]);
      expect(r.stdout).toBe(departCalls(every, 8).map((x) => `${x.gave} ${x.next}\n`).join(""));
    }
  }, 120_000);
});
