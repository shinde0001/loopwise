"use client";
import { useCallback, useEffect, useState, type ReactNode } from "react";
import type { Explanation } from "@/lib/diagnostics/explain";
import type { Language, RunResult, TraceResult } from "@/lib/runner/types";
import { call } from "./call";
import { CodeEditor } from "./CodeEditor";
import { CodeView } from "./CodeView";
import { Machine } from "./Machine";

export function Tips({ items }: { items: Explanation[] }) {
  // One mistake often causes many messages. The first few are the useful ones.
  return (
    <>
      {items.slice(0, 3).map((e, i) => (
        <div key={i} className={`tip ${e.severity}`}>
          <b>{e.line ? `Line ${e.line}: ` : ""}{e.title}</b>
          <p>{e.why}</p>
          <p><b>Try this:</b> {e.fix}</p>
          {e.original && <details className="small"><summary>Original message</summary><code>{e.original}</code></details>}
        </div>
      ))}
      {items.length > 3 && <p className="small muted">There are {items.length - 3} more messages. Fix the first one and run again, because the others often disappear with it.</p>}
    </>
  );
}

/** Remembers unfinished code in this browser. */
export function useDraft(key: string, start: string) {
  const [code, setCode] = useState(start);
  useEffect(() => {
    const saved = localStorage.getItem(key);
    if (saved !== null) setCode(saved);
  }, [key]);
  const update = useCallback((next: string) => {
    setCode(next);
    try {
      if (next === start) localStorage.removeItem(key);
      else localStorage.setItem(key, next);
    } catch { /* storage is full or blocked: the code still works, it is just not remembered */ }
  }, [key, start]);
  return [code, update] as const;
}

interface Props {
  title: string; language: Language; start: string; draftKey: string; stdin?: string;
  editable?: boolean; showInput?: boolean;
  /** Extra buttons, for example Submit. */
  actions?: (code: string, setProblems: (lines: number[]) => void) => ReactNode;
  children?: ReactNode;
}

export function Workbench({ title, language, start, draftKey, stdin = "", editable = true, showInput = false, actions, children }: Props) {
  const [code, setCode] = useDraft(draftKey, start);
  const [input, setInput] = useState(stdin);
  const [busy, setBusy] = useState<"run" | "trace" | null>(null);
  const [run, setRun] = useState<(RunResult & { explanations: Explanation[] }) | null>(null);
  const [trace, setTrace] = useState<{ result: TraceResult; code: string; n: number } | null>(null);
  const [error, setError] = useState("");
  const [problems, setProblems] = useState<number[]>([]);
  const source = editable ? code : start;

  const go = async (what: "run" | "trace") => {
    if (busy) return;
    setBusy(what); setError(""); setProblems([]);
    try {
      const body = { language, code: source, stdin: input };
      if (what === "run") {
        const r = await call<RunResult & { explanations: Explanation[] }>("/api/run", body);
        setRun(r); setTrace(null);
        setProblems(r.explanations.flatMap((e) => (e.line ? [e.line] : [])));
      } else {
        const t = await call<TraceResult & { explanations: Explanation[] }>("/api/trace", body);
        if (t.status === "ok" && t.steps.length) { setTrace((old) => ({ result: t, code: source, n: (old?.n ?? 0) + 1 })); setRun(null); }
        else {
          setTrace(null);
          setRun({ status: t.status === "ok" ? "runtime_error" : t.status, stdout: t.stdout, stderr: t.end.message ?? "", exitCode: null, signal: null, durationMs: 0, diagnostics: t.diagnostics, explanations: t.explanations });
          setProblems(t.explanations.flatMap((e) => (e.line ? [e.line] : [])));
        }
      }
    } catch (e) { setError((e as Error).message); }
    setBusy(null);
  };

  return (
    <section className="box" aria-label={title}>
      <div className="head"><span>{title}</span>{editable && source !== start && <button type="button" className="btn quiet" onClick={() => { setCode(start); setProblems([]); }}>Start over</button>}</div>
      {editable ? <CodeEditor value={code} language={language} label={title} problems={problems} onChange={setCode} onRun={() => go("run")} /> : <CodeView code={start} language={language} label={title} />}
      {showInput && <label className="stdin">Input for the program, typed in before it runs<textarea rows={2} spellCheck={false} value={input} onChange={(e) => setInput(e.target.value)} /></label>}
      <div className="tools">
        <button type="button" className={`btn${actions ? "" : " main"}`} disabled={!!busy} onClick={() => go("run")}>{busy === "run" ? "Running…" : "Run"}</button>
        {language !== "rust" && <button type="button" className="btn" disabled={!!busy} onClick={() => go("trace")}>{busy === "trace" ? "Preparing…" : "Step through"}</button>}
        {actions?.(source, setProblems)}
      </div>
      <div aria-live="polite">
        {error && <div className="tip error"><b>{error}</b></div>}
        {run && (
          <>
            <Tips items={run.explanations} />
            {run.status !== "compile_error" && run.status !== "busy" && <pre className="out" role="group" tabIndex={0} aria-label="Output">{run.stdout || <span className="none">The program ran and printed nothing.</span>}</pre>}
            {run.status === "ok" && run.exitCode !== 0 && <p className="small muted pad">The program ended with code {run.exitCode}. 0 means that all went well.</p>}
          </>
        )}
      </div>
      {trace && <Machine key={trace.n} trace={trace.result} code={trace.code} language={language} />}
      {children}
    </section>
  );
}
