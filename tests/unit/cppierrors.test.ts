import { expect, it } from "vitest";
import { CATCH_TEXTS, CATCHES, catchProgram, catchRun, COUNT_PLACES, FILES, fileRead, fileReadProgram, fileWrite, fileWriteProgram, WRITE_ENDS, MAYBE_WAYS, maybeProgram, maybeRun, NIGHTS, PARSE_LINES, parseLine, parseProgram, rollbackProgram, rollbackRun } from "@/components/lesson/cppierrors";
import { runner } from "@/lib/runner";

const run = (code: string, stdin = "") => runner.run({ language: "cpp", stdin, code });

it("the catch lab shows what the real program does, for all 12 programs", async () => {
  for (const text of CATCH_TEXTS) for (const kind of CATCHES) {
    const mine = catchRun(text, kind), r = await run(catchProgram(text, kind)), at = `${text} ${kind}`;
    expect(r.diagnostics, at).toEqual([]);
    expect(r.stdout, at).toBe(mine.stdout);
    expect(r.status, at).toBe(mine.stderr ? "runtime_error" : "ok");
    if (mine.stderr) expect(r.stderr, at).toContain(mine.stderr);
  }
}, 120_000);

it("the count lab agrees with the compiler, for all 12 programs", async () => {
  for (const place of COUNT_PLACES) for (const night of NIGHTS) {
    const r = await run(rollbackProgram(place, night));
    expect(r, `${place} ${night}`).toMatchObject({ status: "ok", stdout: rollbackRun(place, night).stdout, diagnostics: [] });
  }
}, 120_000);

it("the optional lab shows the real screen, and makes no promise where C++ makes none", async () => {
  for (const empty of [false, true]) for (const way of MAYBE_WAYS) {
    const mine = maybeRun(empty, way), r = await run(maybeProgram(empty, way)), at = `${empty} ${way}`;
    expect(r.diagnostics, at).toEqual([]);
    if (mine.undefined) { expect(r.status, at).toBe("ok"); continue; }
    expect(r.stdout, at).toBe(mine.stdout);
    expect(r.status, at).toBe(mine.stderr ? "runtime_error" : "ok");
    if (mine.stderr) expect(r.stderr, at).toContain(mine.stderr);
  }
}, 120_000);

it("the reading lab reads like the real stream, for all 16 programs", async () => {
  for (const file of FILES) for (const way of [">>", "getline"] as const) for (const name of ["night.txt", "Night.txt"]) {
    const r = await run(fileReadProgram(file, way, name));
    expect(r, `${JSON.stringify(file)} ${way} ${name}`).toMatchObject({ status: "ok", stdout: fileRead(file, way, name).stdout, diagnostics: [] });
  }
}, 120_000);

it("the writing lab shows what really reaches the file, for all 6 programs", async () => {
  for (const mode of ["new", "append"] as const) for (const end of WRITE_ENDS) {
    const r = await run(fileWriteProgram(mode, end));
    expect(r, `${mode} ${end}`).toMatchObject({ status: "ok", stdout: fileWrite(mode, end).stdout, diagnostics: [] });
  }
}, 120_000);

it("the parsing lab reads each line as the real string stream does", async () => {
  const lines = [...PARSE_LINES, "22:00 summit 99999999999", "22:00 summit -", "a b 007", "x y 200", "x y 201", "x y 12 extra more", 'say "hi" 5', "back\\slash 4 5", "\t22:00\tsummit\t35", "22:00 summit 12-3", "22:00 summit +"];
  for (const line of lines) {
    const r = await run(parseProgram(line));
    expect(r, JSON.stringify(line)).toMatchObject({ status: "ok", stdout: `${parseLine(line)}\n`, diagnostics: [] });
  }
}, 120_000);
