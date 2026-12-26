import { describe, expect, it } from "vitest";
import {
  ASSERT_CHECKS, assertProgram, PATH_CALLS, pathProgram, rangeText, READ_FILES, READ_WAYS, readOutcome, readProgram,
  RECORD_LINES, recordProgram, recordSteps, VERSION_FOUND, VERSION_REQS, versionAllows, versionRange,
  type WriteOp, WRITE_OPS, writeAfter, writeProgram,
} from "@/components/lesson/rsifiles";
import { runner } from "@/lib/runner";

const run = (code: string, stdin = "") => runner.run({ language: "rust", code, stdin });
const errors = (r: Awaited<ReturnType<typeof run>>) => r.diagnostics.filter((d) => d.severity === "error").map((d) => d.message);
/** The panic message as the runner shows it, without the line that follows it. */
const panicOf = (stderr: string) => stderr.match(/^The program panicked: ([\s\S]*?)\nat line \d+/)?.[1];

describe("the path lab (modules)", () => {
  it("knows which calls the compiler accepts, and what it says", async () => {
    for (const c of PATH_CALLS) {
      const r = await run(pathProgram(c.call));
      if (c.says) {
        expect([c.call, r.status]).toEqual([c.call, "compile_error"]);
        expect(errors(r)[0]).toContain(c.says);
      } else {
        expect([c.call, r.status, r.stdout]).toEqual([c.call, "ok", `${c.shows}\n`]);
      }
    }
  }, 300_000);
});

describe("the version lab (Cargo)", () => {
  it("follows the table of the Cargo book", () => {
    // https://doc.rust-lang.org/cargo/reference/specifying-dependencies.html
    const book: [string, string][] = [
      ["1.2.3", "from 1.2.3, below 2.0.0"], ["1.2", "from 1.2.0, below 2.0.0"], ["1", "from 1.0.0, below 2.0.0"],
      ["0.2.3", "from 0.2.3, below 0.3.0"], ["0.2", "from 0.2.0, below 0.3.0"], ["0.0.3", "from 0.0.3, below 0.0.4"],
      ["0.0", "from 0.0.0, below 0.1.0"], ["0", "from 0.0.0, below 1.0.0"],
      ["~1.2.3", "from 1.2.3, below 1.3.0"], ["~1.2", "from 1.2.0, below 1.3.0"], ["~1", "from 1.0.0, below 2.0.0"],
      ["=1.2.3", "only 1.2.3"], ["^1.2.3", "from 1.2.3, below 2.0.0"],
    ];
    for (const [req, text] of book) expect([req, rangeText(req)]).toEqual([req, text]);
  });
  it("answers each version of the lab as the rules say", () => {
    const expected: Record<string, boolean[]> = {
      "1.4.2": [false, true, true, false], "1.4": [true, true, false, false], "~1.4": [true, true, false, false],
      "=1.4.2": [true, false, false, false], "0.8": [true, true, false, false], "0.0.3": [true, false, false, false],
    };
    for (const req of VERSION_REQS) expect([req, VERSION_FOUND[req].map((v) => versionAllows(req, v))]).toEqual([req, expected[req]]);
    expect(versionRange("0.8").exact).toBe(false);
    // Every requirement of the lab has a version that fits and one that does not.
    for (const req of VERSION_REQS) expect(new Set(VERSION_FOUND[req].map((v) => versionAllows(req, v))).size).toBe(2);
  });
});

describe("the assert lab (testing)", () => {
  it("shows exactly what the runner shows for each check", async () => {
    for (const c of ASSERT_CHECKS) {
      const r = await run(assertProgram(c.check));
      if (c.panic) {
        expect([c.check, r.status, panicOf(r.stderr)]).toEqual([c.check, "runtime_error", c.panic]);
      } else {
        expect([c.check, r.status, r.stdout]).toEqual([c.check, "ok", "The check passed\n"]);
      }
      expect(r.diagnostics).toEqual([]);
    }
  }, 300_000);
});

describe("the file reading lab", () => {
  it("predicts all nine combinations", async () => {
    for (const f of READ_FILES) for (const w of READ_WAYS) {
      const r = await run(readProgram(f.id, w.id));
      const o = readOutcome(f.id, w.id);
      expect(r.diagnostics).toEqual([]);
      if (o.panic) expect([f.id, w.id, r.status, panicOf(r.stderr)]).toEqual([f.id, w.id, "runtime_error", o.panic]);
      else expect([f.id, w.id, r.status, r.stdout]).toEqual([f.id, w.id, "ok", o.stdout]);
    }
  }, 300_000);
});

describe("the file writing lab", () => {
  it("knows what log.txt holds after each sequence", async () => {
    const seqs: WriteOp[][] = [
      [], ["write"], ["create"], ["append", "append"], ["remove", "append"], ["remove", "appendCreate", "append"],
      ["create", "appendCreate"], ["write", "remove", "remove"], WRITE_OPS.map((o) => o.id),
    ];
    for (const ops of seqs) {
      const r = await run(writeProgram(ops));
      expect([ops, r.status, r.stdout]).toEqual([ops, "ok", writeAfter(ops).screen]);
      expect(r.diagnostics).toEqual([]);
    }
  }, 300_000);
});

describe("the record lab (parsing)", () => {
  it("shows the result that the real parser gives", async () => {
    for (const line of RECORD_LINES) {
      const r = await run(recordProgram(line));
      expect([line, r.status, r.stdout]).toEqual([line, "ok", `${recordSteps(line).result}\n`]);
    }
  }, 300_000);
  it("covers every kind of result", () => {
    const kinds = new Set(RECORD_LINES.map((l) => recordSteps(l).result.match(/^(Ok|Err\(\w+)/)![1]));
    expect([...kinds].sort()).toEqual(["Err(BadSeats", "Err(EmptyField", "Err(WrongParts", "Ok"]);
  });
});
