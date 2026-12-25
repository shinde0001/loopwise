import { describe, expect, it } from "vitest";
import { PARTS_RS, WHOLE_RS, withoutRs } from "@/components/lesson/rsbegin";
import { explainRun } from "@/lib/diagnostics/explain";
import { runner } from "@/lib/runner";

const run = (code: string, stdin = "") => runner.run({ language: "rust", code, stdin });
const main = (body: string) => `fn main() {\n${body}\n}\n`;

describe("the Rust runner", () => {
  it("runs a program", async () => {
    const r = await run(main('    println!("Hello, lake!");'));
    expect(r.status).toBe("ok");
    expect(r.stdout).toBe("Hello, lake!\n");
  }, 60_000);

  it("reads input", async () => {
    const r = await run(main('    let mut s = String::new();\n    std::io::stdin().read_line(&mut s).unwrap();\n    println!("[{}]", s.trim());'), "Ana\n");
    expect(r.stdout).toBe("[Ana]\n");
  }, 60_000);

  it("reports a compile error with the student's line", async () => {
    const r = await run(main("    let x = 5\n    println!(\"{}\", x);"));
    expect(r.status).toBe("compile_error");
    expect(r.diagnostics[0]).toMatchObject({ severity: "error", line: 2 });
    expect(r.diagnostics.some((d) => /aborting/.test(d.message))).toBe(false);
  }, 60_000);

  it("points into the student's line for a mistake inside println!", async () => {
    const r = await run(main('    println!("{}", seats);'));
    expect(r.diagnostics[0]).toMatchObject({ line: 2, option: "E0425" });
  }, 60_000);

  it("keeps warnings of a program that runs", async () => {
    const r = await run(main("    let unused = 3;\n    println!(\"x\");"));
    expect(r.status).toBe("ok");
    expect(r.diagnostics).toEqual([expect.objectContaining({ severity: "warning", option: "unused_variables", line: 2 })]);
  }, 60_000);

  it("turns a panic into a runtime error with its message and line", async () => {
    const r = await run(main("    let v = vec![1, 2];\n    let i = 5;\n    println!(\"{}\", v[i]);"));
    expect(r.status).toBe("runtime_error");
    expect(r.stderr).toContain("The program panicked: index out of bounds: the len is 2 but the index is 5");
    expect(r.stderr).toContain("at line 4");
    expect(r.stderr).not.toContain("RUST_BACKTRACE");
  }, 60_000);

  it("stops an endless loop", async () => {
    expect((await run(main("    let mut x: u64 = 0;\n    loop { x = x.wrapping_add(1); std::hint::black_box(x); }"))).status).toBe("timeout");
  }, 60_000);

  it("builds a program of several files", async () => {
    const code = '// file: main.rs\nmod fares;\nfn main() {\n    println!("{}", fares::adult());\n    println!("{}", std::fs::read_to_string("ports.txt").unwrap().trim());\n}\n// file: fares.rs\npub fn adult() -> u32 {\n    7\n}\n# file: ports.txt\nNorth Pier\n';
    const r = await run(code);
    expect(r.stdout).toBe("7\nNorth Pier\n");
    const broken = await run(code.replace("    7\n", "    \"7\"\n"));
    expect(broken.diagnostics[0]).toMatchObject({ file: "fares.rs", line: 9 });
  }, 60_000);

  it("has no step view, and says so", async () => {
    const t = await runner.trace({ language: "rust", code: main("    println!(\"x\");"), stdin: "" });
    expect(t.steps).toEqual([]);
    expect(t.end.message).toMatch(/not available for Rust/);
  });
});

it("every part that is taken away gives the message of the real compiler", async () => {
  expect((await run(WHOLE_RS)).stdout).toBe("Wind: calm\nFerry: on time\n");
  for (const p of PARTS_RS) {
    expect(WHOLE_RS.split(p.cut), p.id).toHaveLength(2);
    const r = await run(withoutRs(p.id));
    if (p.says) { expect(r.status, p.id).toBe("compile_error"); expect(r.diagnostics[0].message).toBe(p.says); }
    else { expect(r.status, p.id).toBe("ok"); expect(r.diagnostics).toEqual([]); expect(r.stdout).toBe(p.shows); }
  }
}, 120_000);

/** Every mistake is made for real, so the rules follow the words of the compiler that is installed. */
it.each([
  ["use-after-move", main('    let a = String::from("Ana");\n    let b = a;\n    println!("{} {}", a, b);')],
  ["use-after-move", 'fn show(s: String) { println!("{}", s); }\nfn main() {\n    let a = String::from("x");\n    show(a);\n    show(a);\n}'],
  ["two-mutable-borrows", main("    let mut v = vec![1];\n    let a = &mut v;\n    let b = &mut v;\n    a.push(2);\n    b.push(3);")],
  ["borrow-conflict", main("    let mut v = vec![1];\n    let first = &v[0];\n    v.push(2);\n    println!(\"{}\", first);")],
  ["not-mutable", main("    let v = Vec::new();\n    v.push(1);\n    println!(\"{:?}\", v);")],
  ["immutable-assign", main("    let seats = 40;\n    seats = 41;\n    println!(\"{}\", seats);")],
  ["no-value", main("    let x: i32;\n    println!(\"{}\", x);")],
  ["mismatched-types", main('    let seats: i32 = "40";\n    println!("{}", seats);')],
  ["mismatched-types", main("    let a: i32 = 3;\n    let b: f64 = 2.5;\n    println!(\"{}\", a + b);")],
  ["macro-needs-bang", main('    println("Hi");')],
  ["unknown-name", main('    println!("{}", seats);')],
  ["unknown-name", main('    prinln!("Hi");')],
  ["unknown-name", main("    let x = 5;\n    pritn(x);")],
  ["no-method", main("    let n = 5;\n    println!(\"{}\", n.len());")],
  ["cannot-print", main("    let v = vec![1, 2];\n    println!(\"{}\", v);")],
  ["wrong-arguments", 'fn fare(a: u32, b: u32) -> u32 { a + b }\nfn main() {\n    println!("{}", fare(1));\n}'],
  ["overflow", main("    let x: u8 = 255 + 1;\n    println!(\"{}\", x);")],
  ["divide-by-zero", main("    let x = 10 / 0;\n    println!(\"{}\", x);")],
  ["missing-semicolon", main('    let x = 5\n    println!("{}", x);')],
  ["missing-semicolon", main('    println!("a")\n    println!("b");')],
  ["unclosed-quote", main('    println!("Hi);')],
  ["unclosed-brace", 'fn main() {\n    println!("Hi");\n'],
  ["unused-variable", main("    let seats = 40;\n    println!(\"x\");")],
  ["unneeded-mut", main("    let mut seats = 40;\n    println!(\"{}\", seats);")],
  ["out-of-bounds", main("    let v = vec![1, 2];\n    let i = 5;\n    println!(\"{}\", v[i]);")],
  ["overflow", main('    let mut x: u8 = 250;\n    for _ in 0..10 { x += 1; }\n    println!("{}", x);')],
  ["overflow", main('    let a: u32 = 3;\n    let b: u32 = "5".parse().unwrap();\n    println!("{}", a - b);')],
  ["divide-by-zero", main('    let d: i32 = "0".parse().unwrap();\n    println!("{}", 10 / d);')],
  ["unwrap-none", main("    let v: Vec<i32> = Vec::new();\n    println!(\"{}\", v.first().unwrap());")],
  ["unwrap-err", main('    let n: i32 = "abc".parse().unwrap();\n    println!("{}", n);')],
  ["char-quotes", main("    println!('Open');")],
  ["no-main", 'fn start() {\n    println!("Hi");\n}'],
  ["format-needs-text", main("    println!(8 + 4);")],
  ["panic", main('    panic!("The ferry is full");')],
  ["endless-recursion", 'fn down(n: u64) -> u64 { std::hint::black_box(down(n + 1)) + 1 }\nfn main() {\n    println!("{}", down(0));\n}'],
])("%s", async (mistake, code) => {
  const found = explainRun(await run(code));
  expect(found.map((e) => e.mistake), JSON.stringify(found)).toContain(mistake);
}, 60_000);
