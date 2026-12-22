"use client";
import { useState } from "react";
import type { PublicQuestion } from "@/lib/content/public";
import { call } from "../call";
import { CodeView } from "../CodeView";
import { Inline } from "../Inline";
import { useLesson } from "./context";
import { askTutor, tutorKey } from "../tutor";
import { Markdownish } from "../Markdownish";

const KIND: Record<PublicQuestion["type"], string> = {
  choice: "Think", output: "Predict the output", blank: "Fill the gap", order: "Put in order", bug: "Find the bug",
};

/** The answer controls, shared by practice questions and the final check. */
export function QuestionBody({ q, value, onChange, disabled }: { q: PublicQuestion; value: string; onChange: (v: string) => void; disabled?: boolean }) {
  const { view } = useLesson();
  const [picked, setPicked] = useState<number[]>([]);
  const promptId = `q-${q.id}`;
  const setOrder = (ids: number[]) => {
    setPicked(ids);
    onChange(ids.map((id) => q.choices![id].text).join("\n"));
  };
  // Lines of a program keep the code font and their spaces; sentences to put in order do not.
  const code = view.ref.language === "python" || view.ref.language === "bash" ? /^\s|:\s*$|[()=$|>]| -[a-zA-Z]|[;{}]\s*$/ : /[;{}]\s*$/;
  const codeLines = q.type === "order" && q.choices!.some((c) => code.test(c.text));
  return (
    <div className="ask">
      <p className="prompt" id={promptId}><Inline>{q.prompt}</Inline></p>
      {q.code && <CodeView code={q.code} language={view.ref.language} active={q.type === "bug" && value ? Number(value) : undefined} onLine={q.type === "bug" && !disabled ? (n) => onChange(String(n)) : undefined} />}
      {q.type === "choice" && (
        <div role="radiogroup" aria-labelledby={promptId}>
          {q.choices!.map((c) => (
            <button key={c.id} type="button" role="radio" aria-checked={value === String(c.id)} className="choice" disabled={disabled} onClick={() => onChange(String(c.id))}><span><Inline>{c.text}</Inline></span></button>
          ))}
        </div>
      )}
      {q.type === "output" && <textarea rows={2} spellCheck={false} aria-labelledby={promptId} placeholder="What appears on the screen?" style={{ width: "100%" }} value={value} disabled={disabled} onChange={(e) => onChange(e.target.value)} />}
      {q.type === "blank" && <input type="text" className="mono" spellCheck={false} autoComplete="off" autoCapitalize="off" aria-labelledby={promptId} placeholder="Type the missing code" value={value} disabled={disabled} onChange={(e) => onChange(e.target.value)} />}
      {q.type === "order" && (
        <>
          <div className="picked" role="group" aria-label="Your order">
            {picked.length === 0 && <span className="muted small">Choose the lines below in the right order. Choose a line here to take it back.</span>}
            {picked.map((id) => <button key={id} type="button" disabled={disabled} className={`choice${codeLines ? " mono" : ""}`} onClick={() => setOrder(picked.filter((x) => x !== id))}>{q.choices![id].text}</button>)}
          </div>
          <div role="group" aria-label="Lines to choose from">
            {q.choices!.filter((c) => !picked.includes(c.id)).map((c) => <button key={c.id} type="button" disabled={disabled} className={`choice${codeLines ? " mono" : ""}`} onClick={() => setOrder([...picked, c.id])}>{c.text}</button>)}
          </div>
        </>
      )}
    </div>
  );
}

interface Answer { correct: boolean; feedback: string; reveal: { answer: string; explain: string } | null }

export function Ask({ id }: { id: string }) {
  const { view, solved, markSolved } = useLesson();
  const q = view.asks.find((a) => a.id === id)!;
  const [value, setValue] = useState("");
  const [result, setResult] = useState<Answer | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const done = result?.correct ?? false;
  const submit = async () => {
    setBusy(true); setError("");
    try {
      const r = await call<Answer>("/api/answer", { ref: view.ref, id, answer: value });
      setResult(r);
      if (r.correct) markSolved(id);
    } catch (e) { setError((e as Error).message); }
    setBusy(false);
  };
  return (
    <section className={`box turn${done ? " right" : ""}`} aria-label={KIND[q.type]}>
      <div className="head"><span>{KIND[q.type]}</span>{solved.has(id) && !result && <small className="muted">Answered before. Can you still do it?</small>}</div>
      <div className="pad">
        <QuestionBody q={q} value={value} disabled={done} onChange={(v) => { setValue(v); setResult(null); }} />
        {!done && <div className="row" style={{ marginTop: "0.9rem" }}><button type="button" className="btn main" disabled={busy || !value.trim()} onClick={submit}>{busy ? "Checking…" : "Check"}</button></div>}
        <div aria-live="polite">
          {error && <div className="result"><b>{error}</b></div>}
          {result && (
            <div className={`result${done ? " good" : ""}`}>
              <b>{done ? "Right." : "Not yet."}</b>
              <p><Inline>{result.feedback}</Inline></p>
              {result.reveal && <details><summary>Show me the answer</summary><pre style={{ whiteSpace: "pre-wrap" }}>{result.reveal.answer}</pre><p><Inline>{result.reveal.explain}</Inline></p></details>}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

interface CheckResult { score: number; needed: number; passed: boolean; complete: boolean; missing: string[]; results: { id: string; correct: boolean; feedback: string }[] }

export function Check() {
  const { view, checkScore, setCheckScore, setComplete, goTo } = useLesson();
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [result, setResult] = useState<CheckResult | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const left = view.check.filter((q) => !answers[q.id]?.trim()).length;
  const submit = async () => {
    setBusy(true); setError("");
    try {
      const r = await call<CheckResult>("/api/check", { ref: view.ref, answers });
      setResult(r); setCheckScore(Math.max(checkScore ?? 0, r.score)); setComplete(r.complete);
    } catch (e) { setError((e as Error).message); }
    setBusy(false);
  };
  return (
    <section className="box turn" aria-label="Lesson check">
      <div className="head"><span>Lesson check</span><small className="muted">{checkScore !== null ? `Best score: ${checkScore}%` : `${view.check.length} questions`}</small></div>
      {view.check.map((q) => {
        const r = result?.results.find((x) => x.id === q.id);
        return (
          <div key={q.id} className="pad" style={{ borderBottom: "1px solid var(--line)" }}>
            <QuestionBody q={q} value={answers[q.id] ?? ""} onChange={(v) => { setAnswers({ ...answers, [q.id]: v }); setResult(result && { ...result, results: result.results.filter((x) => x.id !== q.id) }); }} />
            {r && <div className={`result${r.correct ? " good" : ""}`}><b>{r.correct ? "Right." : "Not yet."}</b><p><Inline>{r.feedback}</Inline></p></div>}
          </div>
        );
      })}
      <div className="pad" aria-live="polite">
        {error && <div className="tip error"><b>{error}</b></div>}
        {result && (
          <div className={`result${result.passed ? " good" : ""}`} style={{ marginBottom: "1rem" }}>
            <b>You scored {result.score}%.</b>
            <p>{!result.passed ? `You need ${result.needed}%. Read the notes above, change those answers and check again.`
              : result.missing.length ? `The check is passed. These exercises are still open: ${result.missing.join(", ")}.`
              : "Lesson complete. You have shown that you understand it."}</p>
            {result.passed && result.missing.length > 0 && <button type="button" className="btn" onClick={() => goTo("solve")}>Go to the exercises</button>}
          </div>
        )}
        <button type="button" className="btn main" disabled={busy || left > 0} onClick={submit}>{busy ? "Checking…" : left ? `${left} left to answer` : "Check my answers"}</button>
      </div>
    </section>
  );
}

export function OwnWords() {
  const { view } = useLesson();
  const [text, setText] = useState("");
  const [model, setModel] = useState("");
  const [error, setError] = useState("");
  const [words, setWords] = useState("");
  const [busy, setBusy] = useState(false);
  const feedback = async () => {
    setBusy(true); setError("");
    try { const r = await askTutor({ ref: view.ref, mode: "words", question: text.slice(0, 2_000) }); if (r.problem) setError(r.text); else setWords(r.text); } catch (e) { setError((e as Error).message); }
    setBusy(false);
  };
  const save = async () => {
    setError("");
    try { setModel((await call<{ model: string }>("/api/own-words", { ref: view.ref, text })).model); } catch (e) { setError((e as Error).message); }
  };
  return (
    <section className="box turn" aria-label="In your own words">
      <div className="head">In your own words</div>
      <div className="pad ask">
        <p className="prompt" id="own-words">{view.ownWordsPrompt}</p>
        <textarea rows={5} aria-labelledby="own-words" style={{ width: "100%", fontFamily: "var(--body)" }} value={text} onChange={(e) => setText(e.target.value)} />
        <div className="row" style={{ marginTop: "0.6rem" }}>
          <button type="button" className="btn main" disabled={text.trim().length < 20} onClick={save}>Compare with a model answer</button>
          <span className="small muted">This is not graded.</span>
        </div>
        <div aria-live="polite">
          {error && <div className="result"><b>{error}</b></div>}
          {model && <div className="result good"><b>One good answer</b><p>{model}</p><p>Did you mention the same ideas? If one is missing, add it to your text.</p>
            {tutorKey() && <button type="button" className="btn" disabled={busy} onClick={feedback}>{busy ? "The teacher is reading…" : "Ask the AI teacher about my text"}</button>}</div>}
          {words && <div className="result"><b>The AI teacher says</b><Markdownish text={words} /><p className="small muted">An AI can be wrong. Compare it with the model answer.</p></div>}
        </div>
      </div>
    </section>
  );
}
