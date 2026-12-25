export const LANGUAGES = ["c", "cpp", "python", "bash", "rust"] as const;
export type Language = (typeof LANGUAGES)[number];

export interface Diagnostic {
  severity: "error" | "warning" | "note";
  message: string;
  line?: number;
  column?: number;
  /** For a program of many files (see files.ts): the file, while `line` counts in the whole text. */
  file?: string;
  /** gcc warning flag such as -Wuninitialized. From rustc: the error code (E0382), the name of the warning (unused_variables) or "rustc". */
  option?: string;
}

export type RunStatus =
  | "ok"
  | "compile_error"
  | "runtime_error"
  | "timeout"
  | "memory_limit"
  | "output_limit"
  | "busy";

export interface RunResult {
  status: RunStatus;
  stdout: string;
  stderr: string;
  exitCode: number | null;
  signal: string | null;
  durationMs: number;
  diagnostics: Diagnostic[];
}

export interface RunRequest {
  language: Language;
  code: string;
  stdin: string;
}

export interface TraceValue {
  /** Python: two names with the same number hold one and the same list, dictionary or object. */
  same?: string;
  type: string;
  /** Short text form. For arrays/structs, `children` holds the parts. */
  text: string;
  addr?: string;
  /** For pointers: the address pointed at. */
  target?: string;
  children?: { name: string; value: TraceValue }[];
}
export interface TraceVar {
  name: string;
  value: TraceValue;
  /** Declared, but no value has been stored yet. */
  unset?: boolean;
}
export interface TraceStep {
  line: number;
  frames: { name: string; line: number; vars: TraceVar[] }[];
  globals: TraceVar[];
  /** Length of the program output when this step began. */
  outLen: number;
}
export interface TraceResult {
  status: "ok" | "compile_error" | "busy";
  steps: TraceStep[];
  stdout: string;
  end: { kind: "exit" | "crash" | "step_limit" | "timeout"; message?: string };
  diagnostics: Diagnostic[];
}

/**
 * The only door to running student code. The local version uses bubblewrap;
 * a public deployment swaps in one that talks to an isolated machine.
 */
export interface Runner {
  run(req: RunRequest): Promise<RunResult>;
  /** Compile once, then run against many inputs. */
  runMany(language: Language, code: string, stdins: string[]): Promise<RunResult[]>;
  trace(req: RunRequest): Promise<TraceResult>;
}
