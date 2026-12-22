"use client";
import { useState } from "react";
import { count, Goals } from "./start";

/* Interactive parts for the module "Finding slow code". The data comes from the real gcc of the machine that made the lessons, and the unit test makes it again. */

const add = (set: (f: (w: Set<string>) => Set<string>) => void, goals: (string | false)[]) => {
  const found = goals.filter((x): x is string => !!x);
  if (found.length) set((w) => new Set([...w, ...found]));
};

/* ---------- Measuring time: does the loop of a benchmark survive the compiler? ---------- */
export type Level = "O0" | "O2";
export interface Bench { level: Level; used: boolean; keep: boolean }
/** The source of the benchmark function. `used`: the sum is returned. `keep`: the sum is declared volatile. */
export const benchSource = (used: boolean, keep: boolean) =>
  `long work(int n) {\n    ${keep ? "volatile " : ""}long sum = 0;\n    for (int i = 0; i < n; i++) {\n        sum += i % 7;\n    }\n    return ${used ? "sum" : "0"};\n}\n`;
/** What gcc 11 made of the function: the number of machine instructions, and whether a jump back (a loop) is left. Made by `gcc -S` with -O0 or -O2. */
export const BENCH: Record<string, { instructions: number; loop: boolean }> = {
  "O0-false-false": { instructions: 29, loop: true },
  "O0-true-false": { instructions: 29, loop: true },
  "O2-false-false": { instructions: 2, loop: false },
  "O2-true-false": { instructions: 26, loop: true },
  "O0-false-true": { instructions: 31, loop: true },
  "O0-true-true": { instructions: 31, loop: true },
  "O2-false-true": { instructions: 25, loop: true },
  "O2-true-true": { instructions: 25, loop: true },
};
export const benchResult = (b: Bench) => BENCH[`${b.level}-${b.used}-${b.keep}`];
export function benchSays(b: Bench) {
  const r = benchResult(b);
  if (!r.loop) return `The compiler removed the whole loop: ${r.instructions} instructions are left. A stopwatch around this call measures nothing.`;
  if (b.level === "O0") return `Without optimization the compiler keeps everything: ${r.instructions} instructions and the loop. The timing is honest, but slow code is slow.`;
  if (b.keep && !b.used) return `The sum is volatile, so every change of it counts as a visible effect. The loop stays (${r.instructions} instructions), although nobody reads the sum.`;
  return `The sum is used, so the work must be done: the loop stays, with ${r.instructions} instructions after the optimizer has made it smaller.`;
}
const BENCH_GOALS = [["gone", "Make the compiler remove the whole loop."], ["back", "Bring the loop back by using the result."], ["volatile", "Keep the loop of an unused sum, with the optimizer on."], ["debug", "See that -O0 keeps the loop in all four cases."]] as const;

export function BenchLab() {
  const [b, setB] = useState<Bench>({ level: "O0", used: false, keep: false });
  const [won, setWon] = useState(new Set<string>());
  const [seen0, setSeen0] = useState(new Set<string>());
  const set = (n: Bench) => {
    setB(n);
    const r = benchResult(n);
    const zero = new Set(seen0);
    if (n.level === "O0") zero.add(`${n.used}-${n.keep}`);
    setSeen0(zero);
    add(setWon, [n.level === "O2" && !r.loop && "gone", n.level === "O2" && r.loop && n.used && !n.keep && "back", n.level === "O2" && n.keep && !n.used && "volatile", zero.size >= 4 && "debug"]);
  };
  const r = benchResult(b);
  return (
    <section className="box turn lab" aria-label="Benchmark lab">
      <div className="head"><span>Does the loop survive the compiler?</span>{count(won, BENCH_GOALS)}</div>
      <div className="pad">
        <pre tabIndex={0} className="out" role="group" aria-label="The function">{benchSource(b.used, b.keep)}</pre>
        <div className="row">
          <button type="button" className="btn" aria-pressed={b.level === "O2"} onClick={() => set({ ...b, level: b.level === "O0" ? "O2" : "O0" })}>Compile with: -{b.level}</button>
          <button type="button" className="btn" aria-pressed={b.used} onClick={() => set({ ...b, used: !b.used })}>The sum is {b.used ? "returned" : "thrown away"}</button>
          <button type="button" className="btn" aria-pressed={b.keep} onClick={() => set({ ...b, keep: !b.keep })}>The sum is {b.keep ? "volatile" : "a normal variable"}</button>
        </div>
        <p className="mono"><b>{r.instructions}</b> machine instructions. A loop is {r.loop ? "still there" : "not there"}.</p>
        <p className="lab-says" aria-live="polite">{benchSays(b)}</p>
        <Goals items={BENCH_GOALS} won={won} />
      </div>
    </section>
  );
}
/** What gcc 11 made of four functions, with -S: every machine instruction, without the directives. The unit test makes it again. */
export const OPT_FUNCTIONS = [
  { name: "sum_to", source: "long sum_to(int n) {\n    long sum = 0;\n    for (int i = 0; i < n; i++) {\n        sum += i;\n    }\n    return sum;\n}\n", notes: "A loop stays a loop. At -O2 the variables live in registers, so the loop has no memory reads and writes.",
    O0: ["pushq\t%rbp", "movq\t%rsp, %rbp", "movl\t%edi, -20(%rbp)", "movq\t$0, -8(%rbp)", "movl\t$0, -12(%rbp)", "jmp\t.L2", "movl\t-12(%rbp), %eax", "cltq", "addq\t%rax, -8(%rbp)", "addl\t$1, -12(%rbp)", "movl\t-12(%rbp), %eax", "cmpl\t-20(%rbp), %eax", "jl\t.L3", "movq\t-8(%rbp), %rax", "popq\t%rbp", "ret"],
    O2: ["testl\t%edi, %edi", "jle\t.L4", "movslq\t%edi, %rdi", "xorl\t%eax, %eax", "xorl\t%r8d, %r8d", "addq\t%rax, %r8", "addq\t$1, %rax", "cmpq\t%rdi, %rax", "jne\t.L3", "movq\t%r8, %rax", "ret", "xorl\t%r8d, %r8d", "movq\t%r8, %rax", "ret"] },
  { name: "eighth", source: "unsigned eighth(unsigned x) {\n    return x / 8;\n}\n", notes: "A division by 8 of an unsigned number is a shift, even without optimization. The compiler knows this trick, and you do not need to write it.",
    O0: ["pushq\t%rbp", "movq\t%rsp, %rbp", "movl\t%edi, -4(%rbp)", "movl\t-4(%rbp), %eax", "shrl\t$3, %eax", "popq\t%rbp", "ret"],
    O2: ["movl\t%edi, %eax", "shrl\t$3, %eax", "ret"] },
  { name: "fee_for", source: "long fee_for(long amount) {\n    return amount <= 100 ? 2 : amount / 20;\n}\n", notes: "The division by 20 became a multiplication with a magic number and a shift (gcc does this even with -O0). Division is slow, multiplication is fast. What -O2 adds is that the values live in registers and the code is shorter.",
    O0: ["pushq\t%rbp", "movq\t%rsp, %rbp", "movq\t%rdi, -8(%rbp)", "cmpq\t$100, -8(%rbp)", "jle\t.L2", "movq\t-8(%rbp), %rcx", "movabsq\t$7378697629483820647, %rdx", "movq\t%rcx, %rax", "imulq\t%rdx", "movq\t%rdx, %rax", "sarq\t$3, %rax", "sarq\t$63, %rcx", "movq\t%rcx, %rdx", "subq\t%rdx, %rax", "jmp\t.L4", "movl\t$2, %eax", "popq\t%rbp", "ret"],
    O2: ["movl\t$2, %eax", "cmpq\t$100, %rdi", "jle\t.L1", "movabsq\t$7378697629483820647, %rdx", "movq\t%rdi, %rax", "sarq\t$63, %rdi", "imulq\t%rdx", "movq\t%rdx, %rax", "sarq\t$3, %rax", "subq\t%rdi, %rax", "ret"] },
  { name: "find", source: "int find(const int *list, int n, int wanted) {\n    for (int i = 0; i < n; i++) {\n        if (list[i] == wanted) {\n            return i;\n        }\n    }\n    return -1;\n}\n", notes: "The linear search is still a loop of looks. The compiler made it shorter, but it did not make it a binary search, and it never will.",
    O0: ["pushq\t%rbp", "movq\t%rsp, %rbp", "movq\t%rdi, -24(%rbp)", "movl\t%esi, -28(%rbp)", "movl\t%edx, -32(%rbp)", "movl\t$0, -4(%rbp)", "jmp\t.L2", "movl\t-4(%rbp), %eax", "cltq", "leaq\t0(,%rax,4), %rdx", "movq\t-24(%rbp), %rax", "addq\t%rdx, %rax", "movl\t(%rax), %eax", "cmpl\t%eax, -32(%rbp)", "jne\t.L3", "movl\t-4(%rbp), %eax", "jmp\t.L4", "addl\t$1, -4(%rbp)", "movl\t-4(%rbp), %eax", "cmpl\t-28(%rbp), %eax", "jl\t.L5", "movl\t$-1, %eax", "popq\t%rbp", "ret"],
    O2: ["testl\t%esi, %esi", "jle\t.L4", "movslq\t%esi, %rsi", "xorl\t%eax, %eax", "jmp\t.L3", "addq\t$1, %rax", "cmpq\t%rsi, %rax", "je\t.L4", "movl\t%eax, %r8d", "cmpl\t%edx, (%rdi,%rax,4)", "jne\t.L7", "movl\t%r8d, %eax", "ret", "movl\t$-1, %r8d", "movl\t%r8d, %eax", "ret"] },
] as const;

/* ---------- Profiling: how much does a faster part give the whole program? ---------- */
export type ProfileName = "linear" | "binary";
export const HOT_PARTS = ["find_account", "write_report", "build", "everything else"] as const;
/** Shares of the time in percent, measured with phase timers on the machine of the lessons (-O2, 4,000 accounts, 100,000 payments, 40 branches). */
export const HOT_PROFILES: Record<ProfileName, readonly number[]> = { linear: [78, 20, 1, 1], binary: [26, 72, 2, 0] };
export const HOT_FACTORS = [1, 2, 10, 100] as const;
export interface HotRun { times: number[]; total: number; speedup: number; hottest: number }
/** Part i needs `share / factor` after the change. The speed-up is 100 divided by the new total. The first part with the largest time is the hottest. */
export function hotRun(profile: ProfileName, factors: readonly number[]): HotRun {
  const times = HOT_PROFILES[profile].map((s, i) => s / factors[i]);
  const total = times.reduce((a, b) => a + b, 0);
  let hottest = 0;
  times.forEach((t, i) => { if (t > times[hottest]) hottest = i; });
  return { times, total, speedup: 100 / total, hottest };
}
const HOT_GOALS = [["three", "Make the whole program at least 3 times faster."], ["tiny", "Make a part with 2 percent or less 100 times faster, and see how little the whole gains."], ["moves", "Make the hottest part so fast that another part becomes the hottest."], ["one", "Reach 4 times with a change of one part only."]] as const;

export function HotSpotLab() {
  const [profile, setProfile] = useState<ProfileName>("linear");
  const [factors, setFactors] = useState<number[]>([1, 1, 1, 1]);
  const [won, setWon] = useState(new Set<string>());
  const look = (p: ProfileName, f: number[]) => {
    const r = hotRun(p, f);
    const changed = f.filter((x) => x > 1).length;
    const small = f.some((x, i) => x === 100 && HOT_PROFILES[p][i] > 0 && HOT_PROFILES[p][i] <= 2);
    const before = hotRun(p, [1, 1, 1, 1]).hottest;
    add(setWon, [r.speedup >= 3 && "three", small && changed === 1 && r.speedup < 1.03 && "tiny", changed > 0 && r.hottest !== before && "moves", changed === 1 && r.speedup >= 4 && "one"]);
  };
  const pick = (i: number, x: number) => { const f = factors.map((v, j) => (j === i ? x : v)); setFactors(f); look(profile, f); };
  const switchTo = (p: ProfileName) => { setProfile(p); setFactors([1, 1, 1, 1]); };
  const r = hotRun(profile, factors);
  return (
    <section className="box turn lab" aria-label="Hot spot lab">
      <div className="head"><span>How much does a faster part give?</span>{count(won, HOT_GOALS)}</div>
      <div className="pad">
        <div className="row">
          <button type="button" className="btn" aria-pressed={profile === "linear"} onClick={() => switchTo("linear")}>Profile with linear search</button>
          <button type="button" className="btn" aria-pressed={profile === "binary"} onClick={() => switchTo("binary")}>Profile after the binary search</button>
        </div>
        {HOT_PARTS.map((name, i) => (
          <div className="row" key={name} role="group" aria-label={`Make ${name} faster`}>
            <span className="mono"><b>{name}</b>: {HOT_PROFILES[profile][i]} percent</span>
            {HOT_FACTORS.map((x) => <button type="button" key={x} className="btn quiet" aria-pressed={factors[i] === x} onClick={() => pick(i, x)}>{x === 1 ? "as it is" : `${x} times faster`}</button>)}
          </div>
        ))}
        <p className="mono" aria-live="polite">The whole program needs <b>{r.total.toFixed(1)}</b> percent of the old time: <b>{r.speedup.toFixed(2)}</b> times faster. The hottest part is now <b>{HOT_PARTS[r.hottest]}</b>.</p>
        <Goals items={HOT_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Optimizing: the machine code of -O0 and -O2 ---------- */
export type OptLevel = "O0" | "O2";
const OPT_GOALS = [["both", "Look at the same function with -O0 and with -O2."], ["magic", "Find the function in which a division by a constant became a multiplication."], ["loop", "See that a loop is still a loop at -O2."], ["half", "Find a function that has less than half of its instructions at -O2."]] as const;

export function OptLab() {
  const [at, setAt] = useState(0);
  const [level, setLevel] = useState<OptLevel>("O0");
  const [won, setWon] = useState(new Set<string>());
  const [seen, setSeen] = useState(new Set<string>());
  const show = (i: number, l: OptLevel) => {
    setAt(i);
    setLevel(l);
    const f = OPT_FUNCTIONS[i];
    const s = new Set(seen).add(`${i}-${l}`);
    setSeen(s);
    add(setWon, [s.has(`${i}-O0`) && s.has(`${i}-O2`) && "both", l === "O2" && f.O2.some((x) => x.startsWith("imul")) && "magic", l === "O2" && f.O2.some((x) => /^j[a-z]+\s+\.L/.test(x)) && f.source.includes("for") && "loop", l === "O2" && f.O2.length * 2 < f.O0.length && "half"]);
  };
  const f = OPT_FUNCTIONS[at];
  const lines: readonly string[] = f[level];
  return (
    <section className="box turn lab" aria-label="Machine code lab">
      <div className="head"><span>What -O2 did to a function</span>{count(won, OPT_GOALS)}</div>
      <div className="pad">
        <div className="row" role="group" aria-label="Function">
          {OPT_FUNCTIONS.map((x, i) => <button type="button" key={x.name} className="btn" aria-pressed={at === i} onClick={() => show(i, level)}>{x.name}</button>)}
        </div>
        <div className="row" role="group" aria-label="Level">
          {(["O0", "O2"] as const).map((l) => <button type="button" key={l} className="btn quiet" aria-pressed={level === l} onClick={() => show(at, l)}>-{l}</button>)}
        </div>
        <pre tabIndex={0} className="out" role="group" aria-label="The source">{f.source}</pre>
        <pre tabIndex={0} className="out" role="group" aria-label={`Machine code with -${level}`}>{lines.join("\n")}</pre>
        <p className="mono"><b>{lines.length}</b> instructions with -{level}; <b>{f.O0.length}</b> with -O0 and <b>{f.O2.length}</b> with -O2.</p>
        <p className="lab-says" aria-live="polite">{level === "O2" ? f.notes : "Without optimization every variable lives in memory (the places like -4(%rbp)), and the compiler does the work of every line one after the other."}</p>
        <Goals items={OPT_GOALS} won={won} />
      </div>
    </section>
  );
}
