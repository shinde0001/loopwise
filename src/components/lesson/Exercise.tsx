"use client";
import { useRef, useState } from "react";
import type { PublicExercise } from "@/lib/content/public";
import type { Verdict } from "@/lib/runner/judge";
import { call } from "../call";
import { CodeView } from "../CodeView";
import { Inline } from "../Inline";
import { TutorPanel } from "../TutorPanel";
import { Tips, Workbench } from "../Workbench";
import { useLesson } from "./context";

type Reply = Verdict & { complete: boolean; solution: { code: string; notes: string } | null };
const LEVEL = { "warm-up": "Warm-up", core: "Core", stretch: "Bonus" };

/** With `extra`, it is a practice exercise that the AI teacher made. It is tested in the same way, but does not count for the lesson. */
export function Exercise({ id, draft = id, extra }: { id: string; draft?: string; extra?: PublicExercise }) {
  const { view, solved, markSolved, setComplete } = useLesson();
  const e = extra ?? view.exercises.find((x) => x.id === id)!;
  const code = useRef(e.starter);
  const [hints, setHints] = useState(0);
  const [reply, setReply] = useState<Reply | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const submit = async (code: string, setProblems: (l: number[]) => void) => {
    setBusy(true); setError("");
    try {
      const r = extra ? await call<Reply & { gone?: boolean }>("/api/practice/submit", { id, code }) : await call<Reply>("/api/submit", { ref: view.ref, id, code });
      if ("gone" in r && r.gone) throw new Error("This practice exercise is no longer on the server. Ask for a new one.");
      setReply(r); setProblems(r.explanations.flatMap((x) => (x.line ? [x.line] : [])));
      if (r.status === "passed") { markSolved(id); if (!extra) setComplete(r.complete); }
    } catch (err) { setError((err as Error).message); }
    setBusy(false);
  };

  const f = reply?.failed;
  const reads = e.samples.some((s) => s.stdin);
  return (
    <section className={`box ex wide turn${solved.has(id) ? " right" : ""}`} aria-label={`Exercise: ${e.title}`}>
      <div className="head"><span>{e.title}</span><small>{solved.has(id) ? "Solved" : extra ? "Practice" : LEVEL[e.level]}</small></div>
      <div className="pad">
        <p className="story">{e.story}</p>
        <p className="task"><Inline>{e.task}</Inline></p>
        {e.samples.slice(0, 2).map((s, i) => (
          <div key={i} className={`samples${reads ? "" : " one"}`} style={{ marginTop: "0.6rem" }}>
            {reads && <figure><figcaption>Input</figcaption><pre>{s.stdin || "(none)"}</pre></figure>}
            <figure><figcaption>{reads ? "Output" : "The screen must show"}</figcaption><pre>{s.expect || "(nothing)"}</pre></figure>
          </div>
        ))}
        {e.hints.slice(0, hints).map((h, i) => <p key={i} className="hint"><b>Hint {i + 1}.</b> <Inline>{h}</Inline></p>)}
        {hints < e.hints.length && <button type="button" className="btn quiet" onClick={() => setHints(hints + 1)}>{hints ? "Show the next hint" : "Show a hint"}</button>}
      </div>
      <div style={{ borderTop: "1px solid var(--line)" }}>
        <Workbench title="Your solution" language={view.ref.language} start={e.starter} showInput={reads} stdin={e.samples[0]?.stdin}
          draftKey={`draft/${view.ref.language}/${view.ref.level}/${view.ref.lesson}/${draft}`}
          actions={(now, setProblems) => { code.current = now; return <button type="button" className="btn main" disabled={busy} onClick={() => submit(now, setProblems)}>{busy ? "Testing…" : "Submit"}</button>; }} />
      </div>
      <div className="pad" aria-live="polite" hidden={!reply && !error}>
        {error && <div className="tip error"><b>{error}</b></div>}
        {reply && (
          <>
            <div className={`result${reply.status === "passed" ? " good" : ""}`} style={{ marginTop: 0 }}>
              <b>{{
                passed: reply.total > 1 ? `Solved. All ${reply.total} tests passed.` : "Solved. The screen shows exactly the right thing.",
                failed: reply.total > 1 ? `${reply.passedCount} of ${reply.total} tests passed.` : "The program runs, but the screen does not match yet.",
                compile_error: "The code does not compile yet, so it could not be tested.",
                rule: "Nearly there.",
                busy: "Too many programs are running. Please submit again.",
              }[reply.status]}</b>
              {reply.rule && <p>{reply.rule}</p>}
              {f && reads && <p>The first test that failed is about <b>{f.about}</b>.{f.hidden && " Its input is hidden. Think of an example like that and try it yourself with Run."}</p>}
              {f?.note && <p>{f.note}</p>}
            </div>
            {f && !f.hidden && (
              <>
                <div className="samples" style={{ marginTop: "0.8rem" }}>
                  <figure><figcaption>Expected</figcaption><pre>{f.expected || "(nothing)"}</pre></figure>
                  <figure><figcaption>Your output</figcaption><pre>{f.got || "(nothing)"}</pre></figure>
                </div>
                {reads && <p className="small muted">Input for this test: <code>{f.stdin?.replace(/\n/g, " ") || "(none)"}</code>. Put it in the input box and press Step through to find the moment where things go wrong.</p>}
              </>
            )}
            {reply.explanations.length > 0 && <div style={{ marginTop: "0.8rem" }}><Tips items={reply.explanations} /></div>}
            {reply.solution && (
              <details className="fold" style={{ marginTop: "1rem" }}>
                <summary>{reply.status === "passed" ? "Compare with our solution" : "You have tried several times. Here is our solution"}</summary>
                <CodeView code={reply.solution.code} language={view.ref.language} />
                <p><Inline>{reply.solution.notes}</Inline></p>
              </details>
            )}
          </>
        )}
      </div>
      <div className="pad tutor-pad">
        <TutorPanel context={{ ref: view.ref, exercise: id }} now={() => ({
          code: code.current,
          output: f && !f.hidden ? f.got : undefined,
          problem: reply ? [reply.explanations[0]?.title, f && `The test about ${f.about} failed.`, reply.rule].filter(Boolean).join(" ") || undefined : undefined,
        })} />
      </div>
    </section>
  );
}
