"use client";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import type { PublicExercise } from "@/lib/content/public";
import { LessonContext, type LessonState, type LessonView } from "./context";
import { Exercise } from "./Exercise";

interface Props {
  project: boolean; title: string; courseTitle: string; mapHref: string;
  refTo: LessonView["ref"]; stages: PublicExercise[]; initial: string[];
}

/** Shows one stage at a time. All stages share one draft, so a project is one program that grows. */
export function TaskPlayer({ project, title, courseTitle, mapHref, refTo, stages, initial }: Props) {
  const [solved, setSolved] = useState(() => new Set(initial));
  const firstOpen = stages.findIndex((s) => !solved.has(s.id));
  const reached = firstOpen < 0 ? stages.length - 1 : firstOpen;
  const [at, setAt] = useState(reached);
  const router = useRouter();

  const state = useMemo<LessonState>(() => ({
    view: { ref: refTo, title, courseTitle, mapHref, exercises: stages, example: { code: "", stdin: "", lines: {} }, demos: {}, asks: [], check: [], ownWordsPrompt: "", requiredTitles: {}, next: null },
    solved,
    // The server adds the debrief once everything is solved.
    markSolved: (id) => { setSolved((s) => new Set(s).add(id)); router.refresh(); },
    checkScore: null, setCheckScore: () => {}, complete: false, setComplete: () => {}, goTo: () => {},
  }), [refTo, title, courseTitle, mapHref, stages, solved, router]);

  return (
    <LessonContext.Provider value={state}>
      {project && (
        <ol className="stages" aria-label="Steps of this project">
          {stages.map((s, i) => (
            <li key={s.id}><button type="button" className="btn" aria-current={i === at ? "step" : undefined} disabled={i > reached} onClick={() => setAt(i)}>
              {i + 1}. {s.title}{!s.required && " (bonus)"}{solved.has(s.id) && <span className="sr">, solved</span>}
            </button></li>
          ))}
        </ol>
      )}
      <Exercise key={stages[at].id} id={stages[at].id} draft="program" />
      {project && solved.has(stages[at].id) && at < stages.length - 1 && (
        <p><button type="button" className="btn main" onClick={() => setAt(at + 1)}>Go on with step {at + 2}</button> <span className="small muted">Your program comes with you.</span></p>
      )}
    </LessonContext.Provider>
  );
}
