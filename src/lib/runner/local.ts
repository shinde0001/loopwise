import { existsSync, readdirSync, realpathSync } from "node:fs";
import { mkdtemp, rm, writeFile, mkdir, realpath, readdir } from "node:fs/promises";
import { homedir, tmpdir } from "node:os";
import path from "node:path";
import { filesProblem, FILE_MARK, splitFiles, wholeLine, type SourceFile } from "./files";
import { runInSandbox, type SandboxResult } from "./sandbox";
import type { Diagnostic, Language, Runner, RunRequest, RunResult, TraceResult, TraceStep } from "./types";

const SRC = path.join(process.cwd(), "src", "lib");
const PRELUDE = path.join(SRC, "runner", "prelude.c");
const MAX_OUTPUT = 64 * 1024;
const MAX_PARALLEL = 3;
const MAX_WAITING = 20;

class BusyError extends Error {}
let active = 0;
const waiting: (() => void)[] = [];
async function withSlot<T>(fn: () => Promise<T>): Promise<T> {
  if (active >= MAX_PARALLEL) {
    if (waiting.length >= MAX_WAITING) throw new BusyError();
    await new Promise<void>((r) => waiting.push(r)); // the finishing run hands its slot over
  } else active++;
  try {
    return await fn();
  } finally {
    const next = waiting.shift();
    if (next) next();
    else active--;
  }
}

async function withWorkspace<T>(fn: (dir: string) => Promise<T>): Promise<T> {
  const dir = await mkdtemp(path.join(/*turbopackIgnore: true*/ tmpdir(), "loopwise-"));
  try {
    return await fn(dir);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
}

/**
 * Python libraries for the AI lessons, bound read-only into the sandbox at /pylibs (only these folders:
 * the same site-packages also holds huge packages such as torch, which stay hidden). scipy, matplotlib
 * and their helpers come from the system's dist-packages, which the sandbox already sees.
 */
const PY_USER_SITE = path.join(homedir(), ".local", "lib", "python3.10", "site-packages");
const PY_LIBS = ["numpy", "numpy.libs", "pandas", "sklearn", "scikit_learn.libs", "joblib", "threadpoolctl.py", "pytz", "dateutil", "tzdata"];
/** Debian keeps matplotlib's settings and the font list (fontconfig) in /etc, which the sandbox does not see. */
const MPL_RC = "/etc/matplotlibrc";
const pyLibs = (): Record<string, string> =>
  Object.fromEntries([...PY_LIBS.map((n) => [path.join(PY_USER_SITE, n), `/pylibs/${n}`]), [MPL_RC, "/mplrc/matplotlibrc"], ["/etc/fonts", "/etc/fonts"]].filter(([host]) => existsSync(host)));
/** One thread, so that numbers do not change and the task limit holds. scipy 1.8 warns about numpy 1.26 on every import: silenced. */
const PY_ENV = {
  PYTHONPATH: "/pylibs", MATPLOTLIBRC: "/mplrc", LD_LIBRARY_PATH: "/usr/lib/x86_64-linux-gnu/lapack:/usr/lib/x86_64-linux-gnu/blas", MPLBACKEND: "Agg", MPLCONFIGDIR: "/tmp/mpl",
  OMP_NUM_THREADS: "1", OPENBLAS_NUM_THREADS: "1", MKL_NUM_THREADS: "1", NUMEXPR_NUM_THREADS: "1",
  PYTHONWARNINGS: "ignore:A NumPy version >=1.17.3 and <1.25.0 is required:UserWarning",
};
/** Programs that use the data libraries need more room: loading scikit-learn takes about 1 s and 150 MB. */
const usesDataLibs = (code: string) => /^[ \t]*(?:import|from)[ \t]+(?:numpy|pandas|sklearn|scipy|matplotlib|joblib)\b/m.test(code);

/**
 * PyTorch, OpenCV, ONNX and the small ready-made text model for "Deep Learning & Modern AI". These folders are
 * bound only for programs that import them, and such programs run one at a time: each needs up to 1.5 GB.
 */
const DEEP_LIBS = ["torch", "torchgen", "torchvision", "torchvision.libs", "functorch", "nvidia", "triton", "typing_extensions.py", "sympy", "mpmath", "networkx", "jinja2", "markupsafe", "filelock", "fsspec",
  "cv2", "opencv_python.libs", "onnx", "onnxruntime", "onnxruntime.libs", "ml_dtypes", "google", "flatbuffers", "tokenizers", "safetensors"];
const usesDeepLibs = (code: string) => /^[ \t]*(?:import|from)[ \t]+(?:torch|torchvision|cv2|onnx|onnxruntime|tokenizers|safetensors)\b/m.test(code);
/** all-MiniLM-L6-v2 (sentence meaning as 384 numbers), if this machine has it. The lessons read it from /models/minilm. */
const MINILM = path.join(homedir(), ".cache", "huggingface", "hub", "models--sentence-transformers--all-MiniLM-L6-v2");
const deepLibs = (): Record<string, string> => {
  const found: Record<string, string> = Object.fromEntries(DEEP_LIBS.map((n) => [path.join(PY_USER_SITE, n), `/pylibs/${n}`]).filter(([host]) => existsSync(host)));
  try {
    const snap = path.join(MINILM, "snapshots", readdirSync(path.join(MINILM, "snapshots"))[0]);
    for (const n of ["model.safetensors", "tokenizer.json", "config.json"]) if (existsSync(path.join(snap, n))) found[realpathSync(path.join(snap, n))] = `/models/minilm/${n}`;
  } catch { /* the model is not on this machine */ }
  return found;
};
let deepTurn: Promise<unknown> = Promise.resolve();
const oneAtATime = <T>(fn: () => Promise<T>): Promise<T> => {
  const mine = deepTurn.then(fn);
  deepTurn = mine.catch(() => undefined);
  return mine;
};

/**
 * Eigen and OpenCV for the C++ AI lessons. Headers and libraries live under /usr, which the sandbox already sees
 * read-only, so nothing needs binding; programs are linked only when they include the headers (and only if the
 * machine has them: otherwise the compile error shows the missing header). Headless: only core, imgproc, imgcodecs.
 */
const HAS_EIGEN = existsSync("/usr/include/eigen3/Eigen/Dense");
const HAS_OPENCV = existsSync("/usr/include/opencv4/opencv2/core.hpp");
const usesEigen = (code: string) => HAS_EIGEN && /#\s*include\s*<Eigen\//.test(code);
const usesOpenCv = (code: string) => HAS_OPENCV && /#\s*include\s*<opencv2\//.test(code);
const cppLibFlags = (code: string) => [
  ...(usesEigen(code) ? ["-isystem", "/usr/include/eigen3"] : []),
  ...(usesOpenCv(code) ? ["-isystem", "/usr/include/opencv4", "-lopencv_core", "-lopencv_imgproc", "-lopencv_imgcodecs", ...BLAS_PATH.split(":").map((d) => `-L${d}`), "-llapack", "-lblas"] : []),
];
/** liblapack.so.3 and libblas.so.3 are links through /etc/alternatives, which the sandbox does not see. */
const BLAS_PATH = "/usr/lib/x86_64-linux-gnu/lapack:/usr/lib/x86_64-linux-gnu/blas";
const usesCppLibs = (code: string) => usesEigen(code) || usesOpenCv(code);

/** The practice folder of the Bash course. Every run starts with a fresh copy. */
const WORLD = path.join(SRC, "runner", "world");
const SHELL_HOME = "/home/student";
const SHELL_ENV = { USER: "student", TERM: "dumb" };
/** The sandbox has no user database of its own. Without one, whoami and ls -l cannot name the user. */
async function shellUser(dir: string): Promise<Record<string, string>> {
  const users = path.join(/*turbopackIgnore: true*/ dir, "passwd"), groups = path.join(/*turbopackIgnore: true*/ dir, "group");
  await writeFile(users, `student:x:${process.getuid?.()}:${process.getgid?.()}::${SHELL_HOME}:/bin/bash\n`);
  await writeFile(groups, `student:x:${process.getgid?.()}:\n`);
  // /usr/bin/awk is a link that leads through /etc, which the sandbox does not have.
  const awk = await realpath("/usr/bin/awk").catch(() => null);
  return { [users]: "/etc/passwd", [groups]: "/etc/group", ...(awk ? { [awk]: "/etc/alternatives/awk" } : {}) };
}

const fileName = (l: Language) => ({ c: "main.c", cpp: "main.cpp", python: "main.py", bash: "main.sh", rust: "main.rs" })[l];

interface Compiled { ok: boolean; diagnostics: Diagnostic[]; problem?: SandboxResult["killedBy"] }

/** Many files in one text: only when the first line is a mark such as `// file: main.c`. */
const filesOf = (language: Language, code: string) => (language === "bash" ? null : splitFiles(code));

async function compile(dir: string, language: "c" | "cpp", code: string, mode: "run" | "trace"): Promise<Compiled> {
  await mkdir(path.join(/*turbopackIgnore: true*/ dir, "out"), { recursive: true });
  const file = fileName(language);
  const files = filesOf(language, code);
  let sources = [`/work/${file}`];
  let work: Record<string, string> = { [path.join(/*turbopackIgnore: true*/ dir, file)]: `/work/${file}` };
  if (files) {
    const problem = filesProblem(files);
    if (problem) return { ok: false, diagnostics: [{ severity: "error", message: `The program cannot be built: ${problem}` }] };
    const src = path.join(/*turbopackIgnore: true*/ dir, "src");
    await mkdir(src);
    for (const f of files) await writeFile(path.join(/*turbopackIgnore: true*/ src, f.name), f.text);
    sources = files.filter((f) => /\.c(pp)?$/.test(f.name)).map((f) => `/work/${f.name}`);
    work = { [src]: "/work" };
  }
  const r = await runInSandbox({
    argv: [
      language === "c" ? "gcc" : "g++", language === "c" ? "-std=c17" : "-std=c++20",
      "-O0", language === "cpp" && usesCppLibs(code) ? "-g1" : "-g", "-Wall", "-Wextra", "-fdiagnostics-format=json",
      ...(mode === "run" ? ["-fsanitize=address,undefined", "-fno-omit-frame-pointer"] : ["-no-pie"]),
      ...sources, "/lib-loopwise/prelude.c", "-o", "/out/main", ...(language === "cpp" ? cppLibFlags(code) : []), "-lm", "-pthread", ...(/#\s*include\s*<sqlite3\.h>/.test(code) ? ["-lsqlite3"] : []),
    ],
    readOnly: { ...work, [PRELUDE]: "/lib-loopwise/prelude.c" },
    writable: { [path.join(/*turbopackIgnore: true*/ dir, "out")]: "/out" },
    ...(language === "cpp" && usesCppLibs(code) ? { wallMs: 60_000, cpuSeconds: 50, memoryMb: 2_000 } : { wallMs: 15_000, cpuSeconds: 12, memoryMb: 900 }),
    maxTasks: 32, maxOutputBytes: 512 * 1024,
  });
  const diagnostics = pointAtUnfinishedLine(parseGcc(r.stderr, files), code);
  if (r.killedBy || r.signal) {
    diagnostics.push({ severity: "error", message: "The compiler needed too much time or memory for this code." });
  }
  return { ok: r.exitCode === 0, diagnostics, problem: r.killedBy };
}

/**
 * The Rust toolchain of rustup, seen read-only at /opt/rust inside the sandbox.
 * LOOPWISE_RUST may name another toolchain folder (the one that holds bin/rustc).
 */
let toolchain: Promise<string | null> | undefined;
const rustToolchain = () => (toolchain ??= (async () => {
  if (process.env.LOOPWISE_RUST) return process.env.LOOPWISE_RUST;
  const root = path.join(/*turbopackIgnore: true*/ homedir(), ".rustup", "toolchains");
  const all = await readdir(root).catch(() => [] as string[]);
  const pick = all.find((t) => t.startsWith("stable")) ?? all[0];
  return pick ? path.join(/*turbopackIgnore: true*/ root, pick) : null;
})());

/**
 * rustc, edition 2021, without optimisation and with debug assertions, so that an overflow panics.
 * Many files work as in C: `// file: main.rs` first, then other .rs files that main.rs names with `mod`,
 * and data files with `# file: trips.txt`. Data files are copied into the folder where the program runs.
 */
async function compileRust(dir: string, code: string): Promise<Compiled & { files: SourceFile[] | null }> {
  await mkdir(path.join(/*turbopackIgnore: true*/ dir, "out"), { recursive: true });
  const files = splitFiles(code);
  let work: Record<string, string> = { [path.join(/*turbopackIgnore: true*/ dir, "main.rs")]: "/work/main.rs" };
  if (files) {
    const problem = filesProblem(files);
    if (problem) return { ok: false, files, diagnostics: [{ severity: "error", message: `The program cannot be built: ${problem}` }] };
    const src = path.join(/*turbopackIgnore: true*/ dir, "src");
    await mkdir(src);
    for (const f of files) await writeFile(path.join(/*turbopackIgnore: true*/ src, f.name), f.text);
    work = { [src]: "/work" };
  }
  const rust = await rustToolchain();
  if (!rust) return { ok: false, files, diagnostics: [{ severity: "error", message: "Rust is not installed on this server." }] };
  const r = await runInSandbox({
    argv: [
      "/opt/rust/bin/rustc", "--edition", "2021", "--crate-name", "main", "--error-format=json",
      "-C", "opt-level=0", "-C", "debug-assertions=on", "-C", "overflow-checks=on", "-C", "linker=/usr/bin/gcc",
      "--remap-path-prefix", "/work/=", "/work/main.rs", "-o", "/out/main",
    ],
    readOnly: { ...work, [rust]: "/opt/rust" },
    writable: { [path.join(/*turbopackIgnore: true*/ dir, "out")]: "/out" },
    wallMs: 30_000, cpuSeconds: 25, memoryMb: 900, maxTasks: 64, maxOutputBytes: 2 * 1024 * 1024,
  });
  const diagnostics = parseRustc(r.stderr, files);
  if (r.killedBy || r.signal) diagnostics.push({ severity: "error", message: "The compiler needed too much time or memory for this code." });
  else if (r.exitCode !== 0 && !diagnostics.some((d) => d.severity === "error")) diagnostics.push({ severity: "error", message: r.stderr.trim().split("\n").at(-1) || "The program could not be built." });
  return { ok: r.exitCode === 0, diagnostics, problem: r.killedBy, files };
}

interface RustSpan { file_name: string; line_start: number; column_start: number; is_primary: boolean; label: string | null; expansion?: { span: RustSpan } | null }
interface RustItem { $message_type?: string; message: string; level: string; code?: { code: string } | null; spans: RustSpan[]; children: { message: string; level: string }[] }

/**
 * rustc's JSON lines, in the same shape as gcc's. `option` holds the error code (E0382) or the
 * name of the warning (unused_variables), which the explanations use. The label of the place
 * (such as "value borrowed here after move") is added to the message, because it often says the most.
 */
export function parseRustc(text: string, files?: readonly SourceFile[] | null): Diagnostic[] {
  const found: Diagnostic[] = [];
  const own = (f: string) => (files ? files.some((x) => x.name === f) : f === "main.rs");
  for (const line of text.split("\n")) {
    if (!line.startsWith("{")) continue;
    let d: RustItem;
    try { d = JSON.parse(line); } catch { continue; }
    if (d.$message_type && d.$message_type !== "diagnostic") continue;
    if (!d.spans.length && /^(aborting due to|Some errors have|For more information|\d+ warnings? emitted)/.test(d.message)) continue;
    const severity = d.level.startsWith("error") ? "error" : d.level === "warning" ? "warning" : "note";
    // A mistake inside println! is reported in the text of the macro: follow it back to the student's line.
    let at = d.spans.find((s) => s.is_primary) ?? d.spans[0];
    while (at && !own(at.file_name) && at.expansion) at = at.expansion.span;
    const inOwn = at && own(at.file_name);
    const label = at?.is_primary && at.label && !d.message.includes(at.label) && !/^(not found in this scope|unexpected token)$/.test(at.label) ? ` (${at.label})` : "";
    const item: Diagnostic = { severity, message: d.message + label, option: d.code?.code ?? "rustc" };
    if (inOwn) {
      if (!files) Object.assign(item, { line: at.line_start, column: at.column_start });
      else Object.assign(item, { line: wholeLine(files, at.file_name, at.line_start), column: at.column_start, file: at.file_name });
    }
    found.push(item);
  }
  return found;
}

/** The panic of a Rust program, in a few plain lines: its message, and the line of the student's code. */
export function tidyPanic(text: string, files?: readonly SourceFile[] | null): string {
  const m = text.match(/thread '[^']*'(?: \(\d+\))? panicked at ([\w/-]+\.rs):(\d+):\d+:\n([\s\S]*?)(?:\nnote: run with `RUST_BACKTRACE|$)/);
  if (!m) return text.replaceAll("/work/", "");
  const line = files ? wholeLine(files, m[1], Number(m[2])) : m[1] === "main.rs" ? Number(m[2]) : undefined;
  const before = text.slice(0, m.index).replaceAll("/work/", "").trimStart();
  return `${before}The program panicked: ${m[3].trim()}\n${line ? `at line ${line}${files ? ` (${m[1]}, line ${m[2]})` : ""}\n` : ""}`;
}

function rustResult(r: SandboxResult, diagnostics: Diagnostic[], files: SourceFile[] | null): RunResult {
  const panicked = /thread '[^']*'(?: \(\d+\))? (panicked at|has overflowed its stack)/.test(r.stderr);
  const res = toResult(r, diagnostics, null);
  if (panicked && (res.status === "ok" || res.status === "memory_limit")) res.status = "runtime_error";
  if (r.stderr.includes("has overflowed its stack")) res.status = "runtime_error";
  if (/memory allocation of \d+ bytes failed/.test(r.stderr)) res.status = "memory_limit";
  return { ...res, stderr: tidyPanic(r.stderr, files) };
}

interface GccItem {
  kind: string; message: string; option?: string;
  locations?: { caret?: { file: string; line: number; column: number } }[];
}

/** With `files`, every line is counted in the whole text, and the report names its file. */
export function parseGcc(text: string, files?: readonly SourceFile[] | null): Diagnostic[] {
  const found: Diagnostic[] = [];
  for (const line of text.split("\n")) {
    if (line.startsWith("[")) {
      try {
        for (const d of JSON.parse(line) as GccItem[]) {
          const at = d.locations?.[0]?.caret;
          const severity = d.kind.includes("error") ? "error" : d.kind === "warning" ? "warning" : "note";
          if (!files) found.push({ severity, message: d.message, line: at?.line, column: at?.column, option: d.option });
          else {
            const line = wholeLine(files, at?.file, at?.line);
            found.push({ severity, message: d.message, line, column: line ? at?.column : undefined, option: d.option, file: line ? at!.file.replace("/work/", "") : undefined });
          }
        }
        continue;
      } catch { /* not JSON after all: fall through to linker text */ }
    }
    const missing = line.match(/undefined reference to [`']([^']+)'/);
    const twice = line.match(/multiple definition of [`']([^']+)'/);
    if (twice?.[1].startsWith("__odr_asan")) continue; // AddressSanitizer's own echo of the same clash
    const m = missing ? `undefined reference to '${missing[1]}'` : twice ? `multiple definition of '${twice[1]}'` : null;
    if (!m || found.some((d) => d.message === m)) continue;
    const where = files && line.match(/\/work\/([\w-]+\.(?:c|h|cpp|hpp)):(\d+): (?:undefined reference|multiple definition)/);
    const at = where ? wholeLine(files, where[1], Number(where[2])) : undefined;
    found.push(at ? { severity: "error", message: m, line: at, file: where![1] } : { severity: "error", message: m });
  }
  return found;
}

/**
 * For a missing ';' gcc points at the start of the next statement. Students need
 * the line they forgot to finish, so move the report back there.
 */
export function pointAtUnfinishedLine(diagnostics: Diagnostic[], code: string): Diagnostic[] {
  const lines = code.split("\n");
  return diagnostics.map((d) => {
    if (!d.line || !d.column || !/^expected .*;.* before /.test(d.message)) return d;
    if (lines[d.line - 1]?.slice(0, d.column - 1).trim()) return d;
    let i = d.line - 2;
    while (i >= 0 && /^\s*(\/\/.*)?$/.test(lines[i]) && !FILE_MARK.test(lines[i])) i--;
    return i < 0 || FILE_MARK.test(lines[i]) ? d : { ...d, line: i + 1, column: lines[i].length + 1 };
  });
}

/** Sanitizer reports are long and frightening. Keep the useful lines only. */
export function tidyStderr(text: string, files?: readonly SourceFile[] | null): string {
  const asan = text.match(/ERROR: AddressSanitizer: ([^\n]*)/);
  if (!asan) {
    const ub = files && (text.match(/\/work\/([\w-]+\.(?:c|h|cpp|hpp)):(\d+):\d+: runtime error/) ?? [...text.matchAll(/File "\/work\/([\w-]+\.py)", line (\d+)/g)].at(-1));
    const at = ub && wholeLine(files, ub[1], Number(ub[2]));
    return text.replaceAll("/work/", "").replaceAll("/app/", "") + (at ? `at line ${at} (${ub[1]}, line ${ub[2]})\n` : "");
  }
  const main = text.match(/\/work\/main\.c(?:pp)?:(\d+)/);
  // With many files, the first line of the student's own code, counted in the whole text.
  const own = files && text.match(/\/work\/([\w-]+\.(?:c|h|cpp|hpp)):(\d+)/);
  const where = !files ? main?.[1] : own && `${wholeLine(files, own[1], Number(own[2]))} (${own[1]}, line ${own[2]})`;
  // The line of a variable is counted in its own file, which the report does not name.
  const variable = files ? null : text.match(/'([^']+)' \(line (\d+)\)[^\n]*<==/);
  const before = text.slice(0, text.indexOf("=====")).replaceAll("/work/", "");
  const lines = [`Memory error: ${asan[1].split(" on ")[0].split(" (")[0]}`];
  if (where) lines.push(`at line ${where}`);
  if (variable) lines.push(`near variable '${variable[1]}' (declared on line ${variable[2]})`);
  return before + lines.join("\n");
}

function toResult(r: SandboxResult, diagnostics: Diagnostic[], files: SourceFile[] | null): RunResult {
  let status: RunResult["status"] = "ok";
  if (r.killedBy === "output") status = "output_limit";
  else if (r.killedBy === "timeout" || r.signal === "SIGXCPU") status = "timeout";
  else if (r.signal === "SIGKILL" || /MemoryError|AddressSanitizer: (out of memory|.*failed to allocate)/i.test(r.stderr)) status = "memory_limit";
  else if (r.signal || /AddressSanitizer|Traceback \(most recent call last\)|^(Syntax|Indentation|Tab)Error:|runtime error:/m.test(r.stderr)) status = "runtime_error";
  return {
    status, stdout: r.stdout, stderr: tidyStderr(r.stderr, files), exitCode: r.exitCode, signal: r.signal,
    durationMs: r.durationMs, diagnostics,
  };
}

/**
 * A shell goes on after an error, and "exit 1" is an ordinary answer. So a script counts as run,
 * and its error lines, which are also on the screen, are kept apart for the explanations.
 */
function shellResult(r: SandboxResult): RunResult {
  const stdout = tidyShell(r.stdout);
  return { ...toResult({ ...r, signal: r.killedBy || ["SIGXCPU", "SIGKILL"].includes(r.signal ?? "") ? r.signal : null }, [], null), stdout, stderr: shellErrors(stdout) };
}
const tidyShell = (s: string) => s.replaceAll("/app/main.sh: ", "main.sh: ").replaceAll("/work/main.sh: ", "main.sh: ");
/** Lines such as "main.sh: line 3: lss: command not found" and "ls: cannot access 'x': No such file or directory". */
export const shellErrors = (s: string) => s.split("\n").filter((l) => /^main\.sh: |^(ls|cat|cp|mv|rm|mkdir|rmdir|touch|head|tail|grep|sort|uniq|cut|wc|find|sed|awk|chmod|diff|tr|date|sleep|basename|dirname|du|ln|tee|xargs|kill|bash): .+/.test(l)).join("\n");

const failed = (status: RunResult["status"], diagnostics: Diagnostic[] = []): RunResult => ({
  status, stdout: "", stderr: "", exitCode: null, signal: null, durationMs: 0, diagnostics,
});

export class LocalRunner implements Runner {
  async run(req: RunRequest): Promise<RunResult> {
    return (await this.runMany(req.language, req.code, [req.stdin]))[0];
  }

  async runMany(language: Language, code: string, stdins: string[]): Promise<RunResult[]> {
    try {
      return await withSlot(() => withWorkspace(async (dir) => {
        await writeFile(path.join(/*turbopackIgnore: true*/ dir, fileName(language)), code);
        let diagnostics: Diagnostic[] = [];
        let argv: string[];
        let readOnly: Record<string, string>;
        let limits = { wallMs: 5_000, cpuSeconds: 3, memoryMb: 256 };
        if (language === "python") {
          const deep = usesDeepLibs(code), libs = { ...pyLibs(), ...(deep ? deepLibs() : {}) };
          if (deep) limits = { wallMs: 45_000, cpuSeconds: 35, memoryMb: 1_500 };
          else if (usesDataLibs(code)) limits = { wallMs: 20_000, cpuSeconds: 15, memoryMb: 900 };
          const files = filesOf(language, code), problem = files && filesProblem(files);
          if (problem) return stdins.map(() => failed("compile_error", [{ severity: "error", message: `The program cannot be built: ${problem}` }]));
          argv = ["python3", "-B", "-s", "-u", "/app/main.py"];
          readOnly = { [path.join(/*turbopackIgnore: true*/ dir, "main.py")]: "/app/main.py" };
          Object.assign(readOnly, libs);
          if (files) {
            // Every run gets its own copy, so that a program can also change its data files.
            const src = path.join(/*turbopackIgnore: true*/ dir, "src");
            await mkdir(src);
            for (const f of files) await writeFile(path.join(/*turbopackIgnore: true*/ src, f.name), f.text);
            argv = ["sh", "-c", "cp -r --no-preserve=mode /src/. /work && exec python3 -B -s -u /work/main.py"];
            readOnly = { [src]: "/src", ...libs };
          }
        } else if (language === "bash") {
          // Like a real terminal, the screen shows results and errors in the order in which they happen.
          argv = ["bash", "-c", `cp -r --no-preserve=mode /world/. "$HOME" && exec bash /app/main.sh 2>&1`];
          readOnly = { [path.join(/*turbopackIgnore: true*/ dir, "main.sh")]: "/app/main.sh", [WORLD]: "/world", ...await shellUser(dir) };
        } else if (language === "rust") {
          const c = await compileRust(dir, code);
          diagnostics = c.diagnostics;
          if (!c.ok) return stdins.map(() => failed("compile_error", diagnostics));
          argv = ["/app/main"];
          readOnly = { [path.join(/*turbopackIgnore: true*/ dir, "out", "main")]: "/app/main" };
          const data = c.files?.filter((f) => !f.name.endsWith(".rs"));
          if (data?.length) {
            // Every run gets its own copy of the data files, so that a program can also change them.
            readOnly[path.join(/*turbopackIgnore: true*/ dir, "src")] = "/src";
            argv = ["sh", "-c", `for f in ${data.map((f) => f.name).join(" ")}; do cp /src/$f /work/$f; chmod u+w /work/$f; done && exec /app/main`];
          }
        } else {
          if (language === "cpp" && usesCppLibs(code)) limits = { wallMs: 20_000, cpuSeconds: 15, memoryMb: 900 };
          const c = await compile(dir, language, code, "run");
          diagnostics = c.diagnostics;
          if (!c.ok) return stdins.map(() => failed("compile_error", diagnostics));
          argv = ["/app/main"];
          readOnly = { [path.join(/*turbopackIgnore: true*/ dir, "out", "main")]: "/app/main" };
        }
        const results: RunResult[] = [];
        for (const stdin of stdins) {
          const turn = language === "python" && usesDeepLibs(code) ? oneAtATime : <T>(fn: () => Promise<T>) => fn();
          const raw = await turn(() => runInSandbox({
            argv, stdin, readOnly, home: language === "bash" ? SHELL_HOME : undefined,
            ...limits, maxTasks: 24, maxOutputBytes: MAX_OUTPUT,
            env: { ...(language === "python" ? PY_ENV : language === "cpp" ? { LD_LIBRARY_PATH: BLAS_PATH, OMP_NUM_THREADS: "1", OPENCV_LOG_LEVEL: "SILENT", OPENCV_FFMPEG_LOGLEVEL: "-8" } : {}), RUST_BACKTRACE: "0", ASAN_OPTIONS: "detect_leaks=0:color=never", UBSAN_OPTIONS: "print_stacktrace=0:color=never", ...(language === "bash" ? SHELL_ENV : {}) },
          }));
          results.push(language === "bash" ? shellResult(raw) : language === "rust" ? rustResult(raw, diagnostics, splitFiles(code)) : toResult(raw, diagnostics, filesOf(language, code)));
        }
        return results;
      }));
    } catch (e) {
      if (e instanceof BusyError) return stdins.map(() => failed("busy"));
      throw e;
    }
  }

  async trace(req: RunRequest): Promise<TraceResult> {
    const empty = (status: TraceResult["status"], diagnostics: Diagnostic[] = []): TraceResult =>
      ({ status, steps: [], stdout: "", end: { kind: "exit" }, diagnostics });
    try {
      return await withSlot(() => withWorkspace(async (dir) => {
        const file = fileName(req.language);
        await writeFile(path.join(/*turbopackIgnore: true*/ dir, file), req.code);
        await writeFile(path.join(/*turbopackIgnore: true*/ dir, "stdin"), req.stdin);
        const readOnly: Record<string, string> = {
          [path.join(/*turbopackIgnore: true*/ dir, file)]: `/work/${file}`, [path.join(/*turbopackIgnore: true*/ dir, "stdin")]: "/app/stdin",
        };
        let argv: string[];
        let diagnostics: Diagnostic[] = [];
        // No step view for Rust: the lesson says so instead of starting a program.
        if (req.language === "rust") return { ...empty("ok"), end: { kind: "exit", message: "Step through is not available for Rust." } };
        if (filesOf(req.language, req.code)) return empty("compile_error", [{ severity: "error", message: "Step through follows a program of one file only" }]);
        if (req.language === "python") {
          readOnly[path.join(SRC, "tracer", "trace_python.py")] = "/app/trace.py";
          argv = ["python3", "-B", "-s", "/app/trace.py"];
        } else if (req.language === "bash") {
          readOnly[path.join(SRC, "tracer", "trace_bash.py")] = "/app/trace.py";
          readOnly[WORLD] = "/world";
          Object.assign(readOnly, await shellUser(dir));
          argv = ["python3", "-B", "-s", "/app/trace.py"];
        } else {
          const c = await compile(dir, req.language, req.code, "trace");
          diagnostics = c.diagnostics;
          if (!c.ok) return empty("compile_error", diagnostics);
          readOnly[path.join(/*turbopackIgnore: true*/ dir, "out", "main")] = "/app/main";
          readOnly[path.join(SRC, "tracer", "trace_gdb.py")] = "/app/trace.py";
          argv = ["gdb", "-nx", "-q", "-batch", "-iex", "set debug-file-directory /none",
            "-iex", "set auto-load off", "-x", "/app/trace.py", "/app/main"];
        }
        const r = await runInSandbox({
          argv, readOnly, wallMs: 15_000, cpuSeconds: 12, memoryMb: 512, maxTasks: 64,
          maxOutputBytes: 6 * 1024 * 1024, home: req.language === "bash" ? SHELL_HOME : undefined, env: { SOURCE: `/work/${file}`, ...(req.language === "bash" ? SHELL_ENV : {}) },
        });
        const steps: TraceStep[] = [];
        let stdout = "";
        let end: TraceResult["end"] = { kind: "timeout" };
        for (const line of r.stdout.split("\n")) {
          if (!line.startsWith("@LW ")) continue;
          try {
            const rec = JSON.parse(line.slice(4));
            if (typeof rec.out === "string") stdout += req.language === "bash" ? tidyShell(rec.out) : rec.out;
            if (rec.step) steps.push({ ...rec.step, outLen: stdout.length });
            if (rec.end) end = rec.end;
          } catch { /* last line can be cut off when a limit is hit */ }
        }
        return { status: "ok" as const, steps, stdout, end, diagnostics };
      }));
    } catch (e) {
      if (e instanceof BusyError) return empty("busy");
      throw e;
    }
  }
}
