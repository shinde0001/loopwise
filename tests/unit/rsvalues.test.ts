import { describe, expect, it } from "vitest";
import {
  AS_TARGETS_RS, AS_VALUES_RS, asRs, CREW_STEPS_RS, crewProgramRs, crewRs, charTestRs, divideRs, EVAL_RS, FORMAT_SPECS_RS, FORMAT_VALUES_RS, formatRs,
  LIMIT_TYPES_RS, lineRs, MESSAGES_RS, MIX_VALUES_RS, mixCodeRs, mixRs, mutCodeRs, mutResultRs, NAMES_RS, parseRs, routeRs, ROUTE_PORTS_RS,
  SHADOW_RS, STAGES_RS, stepLimitRs, TEST_CHARS_RS,
} from "@/components/lesson/rsvalues";
import { runner } from "@/lib/runner";

const run = (code: string, stdin = "") => runner.run({ language: "rust", code, stdin });
const T = 120_000;

describe("rsvalues labs", () => {
  it("the crew program prints the board in the chosen order, and only one order is safe", async () => {
    const order = ["Ferry arrives", "Passengers board", "Open the gate", "Close the gate"];
    const r = await run(crewProgramRs(order));
    expect(r.stdout).toBe(order.join("\n") + "\n");
    expect(crewRs([...CREW_STEPS_RS]).safe).toBe(true);
    expect(crewRs(order).safe).toBe(false);
  }, T);

  it("each board of the stages lab fails or runs as the lab says", async () => {
    for (const s of STAGES_RS) {
      const r = await run(s.code);
      expect(r.status, s.id).toBe(s.stage === "refused" ? "compile_error" : s.stage === "stops" ? "runtime_error" : "ok");
      if (s.stage !== "refused") expect(r.stdout, s.id).toBe(s.board);
      if (s.stage !== "stops") expect(r.diagnostics.filter((d) => d.severity === "warning"), s.id).toEqual([]);
    }
  }, T);

  it("the messages of the error lab are the compiler's", async () => {
    for (const m of MESSAGES_RS) {
      const r = await run(m.code);
      expect(r.status).toBe("compile_error");
      expect(r.diagnostics[0].message.startsWith(m.headline), m.id).toBe(true);
      expect(r.diagnostics[0].line, m.id).toBe(m.line);
      expect(m.lines[0][0]).toContain(m.headline);
      expect(m.lines[1][0]).toContain(`main.rs:${m.line}:`);
    }
  }, T);

  it("the walks end with the board of the real program", async () => {
    for (const w of [...NAMES_RS, ...SHADOW_RS]) {
      const r = await run(w.code);
      if (w.refused) { expect(r.status).toBe("compile_error"); expect(r.diagnostics[0].message).toContain(w.refused); continue; }
      expect(r.status, w.name).toBe("ok");
      expect(r.stdout, w.name).toBe(w.steps.at(-1)!.board);
      for (const s of w.steps) expect(w.code.split("\n")[s.line - 1].trim().length).toBeGreaterThan(0);
    }
  }, T);

  it("the four mut cases", async () => {
    for (const mut of [false, true]) for (const change of [false, true]) {
      const r = await run(mutCodeRs(mut, change)), e = mutResultRs(mut, change);
      if (e.kind === "refused") { expect(r.status).toBe("compile_error"); expect(e.says).toContain(r.diagnostics[0].message.split(":")[0]); continue; }
      expect(r.status).toBe("ok");
      expect(r.stdout).toBe(e.board);
      expect(r.diagnostics.length > 0).toBe(e.kind === "warns");
      if (e.kind === "warns") expect(e.says).toContain(r.diagnostics[0].message);
    }
  }, T);

  it("the mix lab knows which numbers mix", async () => {
    for (const l of MIX_VALUES_RS) for (const rr of MIX_VALUES_RS) for (const op of ["+", "*"] as const) {
      const r = await run(mixCodeRs(l, rr, op)), e = mixRs(l, rr, op), at = `${l.code} ${op} ${rr.code}`;
      if (!e.ok) { expect(r.status, at).toBe("compile_error"); expect(r.diagnostics[0].message.startsWith(e.out), `${at}: ${r.diagnostics[0].message}`).toBe(true); continue; }
      expect(r.status, at).toBe("ok");
      expect(r.stdout, at).toBe(e.out + "\n");
    }
  }, 600_000);

  it("the route lab builds the String it shows", async () => {
    for (const ports of [[], ["Ash Bay"], [...ROUTE_PORTS_RS]]) {
      const x = routeRs(ports), r = await run(x.code);
      expect(r.status).toBe("ok");
      expect(r.diagnostics).toEqual([]);
      expect(r.stdout).toBe(`${x.text}\n${x.len}\n`);
    }
  }, T);

  it("the char lab answers as Rust does", async () => {
    const body = TEST_CHARS_RS.map((c) => `    let c = ${JSON.stringify(c).replace(/"/g, "'")};\n    println!("{} {} {} {} {}", c.is_alphabetic(), c.is_ascii_digit(), c.is_uppercase(), c.is_whitespace(), c.to_ascii_uppercase());`).join("\n");
    const r = await run(`fn main() {\n${body}\n}\n`);
    const want = TEST_CHARS_RS.map((c) => Object.values(charTestRs(c)).join(" ")).join("\n") + "\n";
    expect(r.stdout).toBe(want);
  }, T);

  it("the format lab shows what println! shows", async () => {
    const lines: string[] = [], want: string[] = [];
    for (const s of FORMAT_SPECS_RS) for (const v of FORMAT_VALUES_RS) { lines.push(`    println!("[${s}]", ${v.code});`); want.push(`[${formatRs(s, v)}]`); }
    const r = await run(`fn main() {\n${lines.join("\n")}\n}\n`);
    expect(r.status).toBe("ok");
    expect(r.stdout.split("\n").slice(0, -1)).toEqual(want);
  }, T);

  it("the line lab knows what read_line and trim give", async () => {
    for (const typed of ["  Ash Bay ", "", "12", "\tOld Mill"]) {
      const r = await run('use std::io;\nfn main() {\n    let mut line = String::new();\n    io::stdin().read_line(&mut line).unwrap();\n    println!("{}|{}|{}", line.len(), line.trim(), line.trim().len());\n}\n', typed + "\n");
      const e = lineRs(typed);
      expect(r.stdout).toBe(`${e.storedLen}|${e.trimmed}|${e.trimmedLen}\n`);
    }
  }, T);

  it("the parse lab parses as Rust does", async () => {
    const texts = ["42", "-7", "+5", "-0", "", " 5", "5 ", "007", "255", "256", "-129", "2147483648", "-2147483649", "1_000", "3.0", "12a", "-", "1.", ".5", "1e3", "inf", "NaN", "Infinity", "+2.5", "1,5", "2.5.1", "e5", "-inf", "0.25", "-0"];
    const lines = texts.flatMap((s) => (["i32", "u8", "f64"] as const).map((t) => `    println!("{:?}", ${JSON.stringify(s)}.parse::<${t}>());`));
    const r = await run(`fn main() {\n${lines.join("\n")}\n}\n`);
    const want = texts.flatMap((s) => (["i32", "u8", "f64"] as const).map((t) => parseRs(s, t).show));
    const got = r.stdout.split("\n").slice(0, -1);
    want.forEach((w, i) => { if (w !== "Ok(...)") expect(got[i], lines[i]).toBe(w); });
  }, T);

  it("the divide lab divides as Rust does", async () => {
    const pairs = [[7, 2], [-7, 2], [7, -2], [6, 3], [1, 5], [0, 4], [-20, 3], [7, 0], [-7, 0], [0, 0]];
    for (const [a, b] of pairs) {
      const code = 'use std::io;\nfn main() {\n    let mut line = String::new();\n    io::stdin().read_line(&mut line).unwrap();\n    let b: i32 = line.trim().parse().unwrap();\n    let a: i32 = ' + a + ';\n    let (fa, fb) = (a as f64, b as f64);\n    println!("{} {}", fa / fb, fa % fb);\n    println!("{}", a / b);\n    println!("{}", a % b);\n}\n';
      const r = await run(code, `${b}\n`), f = divideRs(a, b, true), i = divideRs(a, b, false);
      const out = r.stdout.split("\n");
      expect(out[0], `${a} ${b}`).toBe(`${f.div} ${f.rem}`);
      if (b === 0) { expect(r.status).toBe("runtime_error"); expect(r.stderr).toContain("attempt to divide by zero"); }
      else { expect(out[1]).toBe(i.div); expect(out[2]).toBe(i.rem); }
    }
  }, T);

  it("the limit lab panics where Rust panics", async () => {
    const cases: [keyof typeof LIMIT_TYPES_RS, number, number][] = [["u8", 250, 5], ["u8", 250, 6], ["u8", 3, -3], ["u8", 3, -4], ["i8", 127, 1], ["i8", -128, -1], ["u16", 65530, 10], ["i32", 2147483647, 1]];
    for (const [t, v, d] of cases) {
      const op = d >= 0 ? "+" : "-";
      const code = `use std::io;\nfn main() {\n    let mut line = String::new();\n    io::stdin().read_line(&mut line).unwrap();\n    let v: ${t} = line.trim().parse().unwrap();\n    let d: ${t} = ${Math.abs(d)};\n    println!("{} {}", v.wrapping_${op === "+" ? "add" : "sub"}(d), v.saturating_${op === "+" ? "add" : "sub"}(d));\n    println!("{}", v ${op} d);\n}\n`;
      const r = await run(code, `${v}\n`), e = stepLimitRs(t, v, d);
      expect(r.stdout.split("\n")[0], `${t} ${v} ${d}`).toBe(`${e.wrapping} ${e.saturating}`);
      if (e.ok) expect(r.stdout.split("\n")[1]).toBe(String(e.value));
      else { expect(r.status).toBe("runtime_error"); expect(r.stderr).toContain(e.panic!); }
    }
  }, T);

  it("the as lab converts as Rust does", async () => {
    const lines: string[] = [], want: string[] = [];
    AS_VALUES_RS.forEach((x, i) => { lines.push(`    let x${i}: ${x.t} = ${x.code};`); for (const t of AS_TARGETS_RS) { lines.push(`    println!("{}", x${i} as ${t});`); want.push(asRs(x.v, x.t, t)); } });
    const r = await run(`fn main() {\n${lines.join("\n")}\n}\n`);
    expect(r.status).toBe("ok");
    expect(r.stdout.split("\n").slice(0, -1)).toEqual(want);
  }, T);

  it("the steps of each calculation end with Rust's value", async () => {
    const r = await run(`fn main() {\n${EVAL_RS.map((e) => `    println!("{}", ${e.code});`).join("\n")}\n}\n`);
    expect(r.stdout).toBe(EVAL_RS.map((e) => e.value).join("\n") + "\n");
    for (const e of EVAL_RS) expect(e.steps.at(-1)).toBe(e.value);
  }, T);
});
