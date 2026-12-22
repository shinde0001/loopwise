import { spawn } from "node:child_process";

export interface SandboxOptions {
  argv: string[];
  stdin?: string;
  /** Host path -> sandbox path, read-only. */
  readOnly?: Record<string, string>;
  /** Host path -> sandbox path, writable. Only used for compiler output. */
  writable?: Record<string, string>;
  wallMs: number;
  cpuSeconds: number;
  memoryMb: number;
  maxTasks: number;
  maxOutputBytes: number;
  env?: Record<string, string>;
  /** The folder in which the program starts, empty and writable. */
  home?: string;
}

export interface SandboxResult {
  stdout: string;
  stderr: string;
  exitCode: number | null;
  signal: string | null;
  killedBy: "timeout" | "output" | null;
  durationMs: number;
}

/**
 * Runs a command with no network, no view of the user's files, and hard limits.
 * systemd-run sets the memory/process limits (cgroups) because address-space
 * limits would break AddressSanitizer.
 */
export function runInSandbox(o: SandboxOptions): Promise<SandboxResult> {
  const binds: string[] = [];
  for (const [host, inside] of Object.entries(o.readOnly ?? {})) binds.push("--ro-bind", host, inside);
  for (const [host, inside] of Object.entries(o.writable ?? {})) binds.push("--bind", host, inside);
  const env = { PATH: "/usr/bin", HOME: o.home ?? "/work", LANG: "C.UTF-8", TMPDIR: "/tmp", ...o.env };

  const args = [
    "--user", "--scope", "-q", "--collect",
    "-p", `MemoryMax=${o.memoryMb}M`, "-p", "MemorySwapMax=0", "-p", `TasksMax=${o.maxTasks}`,
    "--", "bwrap",
    "--unshare-all", "--die-with-parent", "--new-session", "--cap-drop", "ALL", "--clearenv",
    ...Object.entries(env).flatMap(([k, v]) => ["--setenv", k, v]),
    "--ro-bind", "/usr", "/usr",
    "--symlink", "usr/bin", "/bin", "--symlink", "usr/lib", "/lib", "--symlink", "usr/lib64", "/lib64",
    "--proc", "/proc", "--dev", "/dev", "--tmpfs", "/tmp", "--tmpfs", "/work", ...(o.home ? ["--tmpfs", o.home] : []),
    ...binds,
    "--chdir", o.home ?? "/work",
    "--", "/usr/bin/prlimit", `--cpu=${o.cpuSeconds}:${o.cpuSeconds + 2}`, "--fsize=33554432", "--core=0", "--nofile=64",
    "--", ...o.argv,
  ];

  return new Promise((resolve, reject) => {
    const started = performance.now();
    const child = spawn("systemd-run", args, { stdio: ["pipe", "pipe", "pipe"] });
    let killedBy: SandboxResult["killedBy"] = null;
    let size = 0;
    const out: Buffer[] = [];
    const err: Buffer[] = [];
    const kill = (why: "timeout" | "output") => {
      killedBy ??= why;
      child.kill("SIGKILL"); // bwrap is pid 1 of the sandbox: everything inside dies with it
    };
    const timer = setTimeout(() => kill("timeout"), o.wallMs);
    const collect = (into: Buffer[]) => (chunk: Buffer) => {
      const room = o.maxOutputBytes - size;
      if (room > 0) into.push(chunk.subarray(0, room));
      size += chunk.length;
      if (size > o.maxOutputBytes) kill("output");
    };
    child.stdout.on("data", collect(out));
    child.stderr.on("data", collect(err));
    child.stdin.on("error", () => {}); // program ended without reading its input
    child.stdin.end(o.stdin ?? "");
    child.on("error", (e) => { clearTimeout(timer); reject(e); });
    child.on("close", (code, signal) => {
      clearTimeout(timer);
      // Programs inside the sandbox report signals as 128 + n.
      const names: Record<number, string> = { 4: "SIGILL", 6: "SIGABRT", 8: "SIGFPE", 9: "SIGKILL", 11: "SIGSEGV", 24: "SIGXCPU", 25: "SIGXFSZ" };
      const inner = code !== null && code > 128 ? names[code - 128] ?? null : null;
      resolve({
        stdout: Buffer.concat(out).toString("utf8"),
        stderr: Buffer.concat(err).toString("utf8"),
        exitCode: code,
        signal: signal ?? inner,
        killedBy,
        durationMs: Math.round(performance.now() - started),
      });
    });
  });
}
