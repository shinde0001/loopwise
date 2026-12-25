"use client";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import type { TraceResult } from "@/lib/runner/types";
import { usualLine } from "@/lib/content/usual-line";
import { call } from "../call";
import { CodeView } from "../CodeView";
import { Flap } from "../Flap";
import { Inline } from "../Inline";
import { Machine } from "../Machine";
import { Workbench } from "../Workbench";
import { useLesson } from "./context";

const program = (view: ReturnType<typeof useLesson>["view"], name: string) =>
  name === "example" ? { code: view.example.code, stdin: view.example.stdin } : view.demos[name];

/** A message from a colleague. */
export function Say({ who, role, children }: { who: string; role: string; children: ReactNode }) {
  return <div className="say"><span aria-hidden><Flap text={who[0]} /></span><div><p className="from"><b>{who}</b> <span>{role}</span></p><div className="text">{children}</div></div></div>;
}
export const Note = ({ children }: { children: ReactNode }) => <div className="note">{children}</div>;
export const Try = ({ children }: { children: ReactNode }) => <div className="note">{children}</div>;
export const Trap = ({ title, children }: { title: string; children: ReactNode }) => <div className="trap"><h4>{title}</h4>{children}</div>;
export const Compare = ({ children }: { children: ReactNode }) => <div className="compare wide">{children}</div>;
export const Deeper = ({ title, children }: { title: string; children: ReactNode }) => <details className="fold"><summary>{title}</summary>{children}</details>;
export const Interview = ({ q, children }: { q: string; children: ReactNode }) => <details className="fold"><summary>{q}</summary>{children}</details>;

export function Code({ name, title, edit = false }: { name: string; title: string; edit?: boolean }) {
  const { view } = useLesson();
  const p = program(view, name);
  return <Workbench title={title} language={view.ref.language} start={p.code} stdin={p.stdin} editable={edit} draftKey={`draft/${view.ref.language}/${view.ref.level}/${view.ref.lesson}/code-${name}`} />;
}

export function Trace({ name }: { name: string }) {
  const { view } = useLesson();
  const p = program(view, name);
  const [trace, setTrace] = useState<TraceResult | null>(null);
  const [state, setState] = useState<"idle" | "busy" | string>("idle");
  // There is no step view for Rust programs (yet). The lesson still shows the code.
  if (view.ref.language === "rust") return (
    <section className="box wide" aria-label="Step through the program">
      <div className="head"><span>Step through it</span></div>
      <p className="small muted pad">Step through is not available for Rust. Run the program, and predict each line before you do.</p>
      <CodeView code={p.code} language="rust" />
    </section>
  );
  const start = async () => {
    setState("busy");
    try {
      const t = await call<TraceResult>("/api/trace", { language: view.ref.language, ...p });
      if (!t.steps.length) throw new Error("The program could not be started. Please try again.");
      setTrace(t); setState("idle");
    } catch (e) { setState((e as Error).message); }
  };
  return (
    <section className="box wide" aria-label="Step through the program">
      <div className="head"><span>Step through it</span>{!trace && <button type="button" className="btn main" disabled={state === "busy"} onClick={start}>{state === "busy" ? "Starting…" : "Start the program"}</button>}</div>
      {state !== "idle" && state !== "busy" && <div className="tip error"><b>{state}</b></div>}
      {trace ? <Machine trace={trace} code={p.code} language={view.ref.language} /> : <CodeView code={p.code} language={view.ref.language} />}
    </section>
  );
}

export function Read() {
  const { view } = useLesson();
  const [line, setLine] = useState<number>();
  const text = line ? view.example.lines[line] : undefined;
  return (
    <section className="box" aria-label="Read the program line by line">
      <div className="head"><span>Choose a line</span></div>
      <CodeView code={view.example.code} language={view.ref.language} active={line} onLine={setLine} />
      <p className="say-step" aria-live="polite">{line ? <><b>Line {line}.</b> <Inline>{text ?? usualLine(view.example.code.split("\n")[line - 1] ?? "", view.ref.language)}</Inline></> : "The explanation appears here."}</p>
    </section>
  );
}

export function Finish() {
  const { view, complete, checkScore, solved, goTo } = useLesson();
  const open = Object.entries(view.requiredTitles).filter(([id]) => !solved.has(id)).map(([, t]) => t);
  return (
    <section className="box" aria-label="Your result">
      <div className="pad">
        {complete ? (
          <>
            <h3>Lesson complete</h3>
            <p>{view.next?.href ? `You can go on to "${view.next.title}".` : view.next ? `The next lesson, "${view.next.title}", is still being written.` : "This was the last lesson of the course."}</p>
            <div className="row">{view.next?.href && <Link className="btn main" href={view.next.href}>Next lesson</Link>}<Link className="btn" href={view.mapHref}>Course map</Link></div>
          </>
        ) : (
          <>
            <h3>Almost done</h3>
            <p>To complete this lesson:</p>
            <ul>
              {(checkScore ?? 0) < 80 && <li>Score 80% in the check{checkScore !== null && ` (your best so far is ${checkScore}%)`}</li>}
              {open.map((t) => <li key={t}>Solve "{t}"</li>)}
            </ul>
            <div className="row">{open.length > 0 && <button type="button" className="btn main" onClick={() => goTo("solve")}>Go to the exercises</button>}{(checkScore ?? 0) < 80 && <button type="button" className="btn" onClick={() => goTo("prove")}>Go to the check</button>}</div>
          </>
        )}
      </div>
    </section>
  );
}
