"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { askTutor, tutorKey } from "./tutor";
import { Markdownish } from "./Markdownish";

interface Props {
  context: { ref?: unknown; exercise?: string };
  /** The code as it is now, and what the last test said. */
  now: () => { code: string; output?: string; problem?: string };
}
type Said = { who: "you" | "teacher"; text: string; problem?: boolean };

export function TutorPanel({ context, now }: Props) {
  const [has, setHas] = useState(false);
  const [rung, setRung] = useState(0);
  const [talk, setTalk] = useState<Said[]>([]);
  const [question, setQuestion] = useState("");
  const [line, setLine] = useState("");
  const [busy, setBusy] = useState(false);
  useEffect(() => setHas(!!tutorKey()), []);

  if (!has) return <p className="small muted tutor-off">An AI teacher can help here too. <Link href="/settings">Add your free Gemini key in Settings</Link>.</p>;

  const go = async (mode: string, you: string, extra: Record<string, unknown> = {}) => {
    if (busy) return;
    setBusy(true);
    const history = talk.filter((t) => !t.problem).slice(-6).map((t) => ({ role: t.who === "you" ? "user" : "model", text: t.text }));
    const next: Said[] = [...talk, { who: "you", text: you }];
    setTalk(next);
    try {
      const r = await askTutor({ ...context, ...now(), mode, history, ...extra });
      setTalk([...next, { who: "teacher", text: r.text, problem: !!r.problem }]);
      if (mode === "hint" && !r.problem) setRung(Math.min(rung + 1, 3));
    } catch (e) { setTalk([...next, { who: "teacher", text: (e as Error).message, problem: true }]); }
    setBusy(false);
  };

  return (
    <section className="tutor" aria-label="AI teacher">
      <div className="tutor-head"><b>AI teacher</b><span className="small muted">Hints first. It does not write your solution.</span></div>
      <div className="tutor-talk" aria-live="polite">
        {talk.map((t, i) => <div key={i} className={`said ${t.who}${t.problem ? " problem" : ""}`}><small>{t.who === "you" ? "You" : "Teacher"}</small>{t.who === "you" ? <p>{t.text}</p> : <Markdownish text={t.text} />}</div>)}
        {busy && <p className="small muted">The teacher is thinking…</p>}
      </div>
      <div className="row">
        <button type="button" className="btn" disabled={busy} onClick={() => go("hint", `Hint ${rung + 1}, please.`, { rung })}>{rung < 3 ? `Hint ${rung + 1} of 4` : "Hint 4 again"}</button>
        <button type="button" className="btn" disabled={busy} onClick={() => go("why", "Why is this wrong?")}>Why is this wrong?</button>
        <button type="button" className="btn" disabled={busy} onClick={() => go("simpler", "Explain the idea more simply.")}>Simpler</button>
        <button type="button" className="btn" disabled={busy} onClick={() => go("example", "Another example, please.")}>Another example</button>
      </div>
      <form className="row" onSubmit={(e) => { e.preventDefault(); const n = Number(line); if (n >= 1) go("line", `Explain line ${n}.`, { line: n }); }}>
        <label className="small">Explain line <input className="mono" inputMode="numeric" size={3} value={line} onChange={(e) => setLine(e.target.value.replace(/\D/g, ""))} /></label>
        <button type="submit" className="btn quiet" disabled={busy || !line}>Explain</button>
      </form>
      <form className="row ask" onSubmit={(e) => { e.preventDefault(); const q = question.trim(); if (q) { go("chat", q, { question: q }); setQuestion(""); } }}>
        <input aria-label="Your question to the teacher" placeholder="Ask anything about this exercise" value={question} maxLength={2000} onChange={(e) => setQuestion(e.target.value)} />
        <button type="submit" className="btn" disabled={busy || !question.trim()}>Ask</button>
      </form>
    </section>
  );
}
