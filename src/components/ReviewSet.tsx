"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { PublicQuestion } from "@/lib/content/public";
import { call } from "./call";
import { Inline } from "./Inline";
import { LessonContext, type LessonState } from "./lesson/context";
import { QuestionBody } from "./lesson/Question";
import type { Language } from "@/lib/runner/types";

type Result = { results: { id: string; correct: boolean; feedback: string }[]; passed: boolean; step: number; dueAt: string | null };

export function ReviewSet({ refTo, title, href, questions }: { refTo: { language: string; level: string; lesson: string }; title: string; href: string; questions: PublicQuestion[] }) {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const router = useRouter();
  const left = questions.filter((q) => !answers[q.id]?.trim()).length;
  const submit = async () => {
    setBusy(true); setError("");
    try { setResult(await call<Result>("/api/review", { ref: refTo, answers })); } catch (e) { setError((e as Error).message); }
    setBusy(false);
  };
  const days = result?.dueAt ? Math.round((new Date(result.dueAt).getTime() - Date.now()) / 86_400_000) : 0;
  const frame: LessonState = {
    view: { ref: { ...refTo, language: refTo.language as Language }, title, courseTitle: "", mapHref: href, exercises: [], example: { code: "", stdin: "", lines: {} }, demos: {}, asks: questions, check: [], ownWordsPrompt: "", requiredTitles: {}, next: null },
    solved: new Set(), markSolved: () => {}, checkScore: null, setCheckScore: () => {}, complete: false, setComplete: () => {}, goTo: () => {},
  };
  return (
    <LessonContext.Provider value={frame}>
    <section className="box turn" aria-label={`Review: ${title}`}>
      <div className="head"><span>{title}</span><small className="muted">{questions.length} questions</small></div>
      {questions.map((q) => {
        const r = result?.results.find((x) => x.id === q.id);
        return (
          <div key={q.id} className="pad" style={{ borderBottom: "1px solid var(--line)" }}>
            <QuestionBody q={q} value={answers[q.id] ?? ""} disabled={!!result} onChange={(v) => setAnswers({ ...answers, [q.id]: v })} />
            {r && <div className={`result${r.correct ? " good" : ""}`}><b>{r.correct ? "Right." : "Not this time."}</b><p><Inline>{r.feedback}</Inline></p></div>}
          </div>
        );
      })}
      <div className="pad" aria-live="polite">
        {error && <div className="tip error"><b>{error}</b></div>}
        {result ? (
          <>
            <div className={`result${result.passed ? " good" : ""}`} style={{ marginTop: 0 }}>
              <b>{result.results.filter((r) => r.correct).length} of {result.results.length} right.</b>
              <p>{!result.passed ? "This lesson comes back tomorrow. Read the notes above, or open the lesson again."
                : result.dueAt ? `Well remembered. The next review of this lesson is in ${days} ${days === 1 ? "day" : "days"}.`
                : "Five reviews in a row. This lesson is yours now, and it will not come back."}</p>
            </div>
            <div className="row" style={{ marginTop: "1rem" }}>
              <button type="button" className="btn main" onClick={() => router.refresh()}>Next</button>
              {!result.passed && <a className="btn" href={href}>Open the lesson</a>}
            </div>
          </>
        ) : <button type="button" className="btn main" disabled={busy || left > 0} onClick={submit}>{busy ? "Checking…" : left ? `${left} left to answer` : "Check my answers"}</button>}
      </div>
    </section>
    </LessonContext.Provider>
  );
}
