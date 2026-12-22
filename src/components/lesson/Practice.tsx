"use client";
import { useEffect, useState } from "react";
import type { PublicExercise } from "@/lib/content/public";
import { call } from "../call";
import { tutorKey, tutorModel } from "../tutor";
import { useLesson } from "./context";
import { Exercise } from "./Exercise";

/** More exercises, written by the AI teacher and proved by our own tests before the student sees them. */
export function Practice() {
  const { view } = useLesson();
  const [has, setHas] = useState(false);
  const [e, setE] = useState<PublicExercise | null>(null);
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState("");
  useEffect(() => setHas(!!tutorKey()), []);
  if (!has) return null;

  const more = async () => {
    setBusy(true); setProblem("");
    try {
      const r = await call<{ exercise?: PublicExercise; problem?: string }>("/api/practice", { ref: view.ref, key: tutorKey(), model: tutorModel() });
      if (r.exercise) setE(r.exercise); else setProblem(r.problem ?? "Please try again.");
    } catch (err) { setProblem((err as Error).message); }
    setBusy(false);
  };
  return (
    <section aria-label="More practice">
      <h2>More practice</h2>
      <p>The AI teacher can write another exercise about this lesson. We run its solution against its tests first, and show you only an exercise that works. It is extra: it does not count for the lesson.</p>
      {e && <Exercise key={e.id} id={e.id} extra={e} />}
      <button type="button" className="btn" disabled={busy} onClick={more}>{busy ? "Writing and testing an exercise…" : e ? "Give me another one" : "Give me an exercise"}</button>
      <p aria-live="polite">{problem}</p>
    </section>
  );
}
