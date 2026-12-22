"use client";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { STEP_NAMES, type StepId } from "@/lib/content/schema";
import { call } from "../call";
import { Practice } from "./Practice";
import { LessonContext, type LessonState, type LessonView } from "./context";

interface Props {
  view: LessonView; steps: { id: StepId; title: string; body: ReactNode }[];
  initial: { furthest: number; solved: string[]; checkScore: number | null; complete: boolean };
}

export function LessonPlayer({ view, steps, initial }: Props) {
  const [at, setAt] = useState(Math.min(initial.furthest, steps.length - 1));
  const [furthest, setFurthest] = useState(initial.furthest);
  const [solved, setSolved] = useState(() => new Set(initial.solved));
  const [checkScore, setCheckScore] = useState(initial.checkScore);
  const [complete, setComplete] = useState(initial.complete);
  const [opened, setOpened] = useState(() => new Set([at]));
  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  const go = (i: number) => {
    moved.current = true;
    setAt(i);
    setOpened((o) => new Set(o).add(i));
    if (i > furthest) {
      setFurthest(i);
      // Losing this only means the lesson reopens one step earlier.
      call("/api/progress", { ref: view.ref, step: i }).catch(() => {});
    }
  };
  // Opening a lesson counts as starting it, so Home can offer to continue here.
  useEffect(() => { call("/api/progress", { ref: view.ref, step: 0 }).catch(() => {}); }, [view.ref]);
  useEffect(() => {
    if (!moved.current) return;
    window.scrollTo({ top: 0 });
    heading.current?.focus({ preventScroll: true });
  }, [at]);

  const state = useMemo<LessonState>(() => ({
    view, solved, checkScore, setCheckScore, complete,
    setComplete: (d) => setComplete((old) => old || d),
    markSolved: (id) => setSolved((s) => new Set(s).add(id)),
    goTo: (id) => go(steps.findIndex((s) => s.id === id)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }), [view, solved, checkScore, complete, furthest]);

  return (
    <LessonContext value={state}>
      <div className="lesson">
        <nav className="rail" aria-label="Steps of this lesson">
          <Link className="back" href={view.mapHref}>← {view.courseTitle}</Link>
          <p className="name">{view.title}</p>
          <ol>{steps.map((s, i) => <li key={s.id}><button type="button" className={i <= furthest ? "seen" : ""} aria-current={i === at ? "step" : undefined} onClick={() => go(i)}><span>{STEP_NAMES[s.id]}</span></button></li>)}</ol>
        </nav>
        <main className="page" id="main">
          <header><h1 ref={heading} tabIndex={-1}>{steps[at].title}</h1></header>
          {/* A step stays mounted once opened, so typed answers survive moving around. */}
          {steps.map((s, i) => opened.has(i) && <div key={s.id} className="prose" hidden={i !== at}>{s.body}{s.id === "solve" && <Practice />}</div>)}
        </main>
      </div>
      <div className="bar">
        <div className="track" aria-hidden><i style={{ width: `${((at + 1) / steps.length) * 100}%` }} /></div>
        <div className="row">
          <button type="button" className="btn" disabled={at === 0} onClick={() => go(at - 1)}>Back</button>
          <span className="small muted">{at + 1} of {steps.length}</span>
          {at < steps.length - 1 ? <button type="button" className="btn main" onClick={() => go(at + 1)}>Continue</button> : <Link className="btn" href={view.mapHref}>Course map</Link>}
        </div>
      </div>
    </LessonContext>
  );
}
