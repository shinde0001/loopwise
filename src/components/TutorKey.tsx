"use client";
import { useEffect, useState } from "react";
import { askTutor, DEFAULT_MODEL, KEY, MODEL } from "./tutor";

export function TutorKey() {
  const [key, setKey] = useState("");
  const [model, setModel] = useState(DEFAULT_MODEL);
  const [say, setSay] = useState("");
  const [saved, setSaved] = useState(false);
  useEffect(() => { const k = localStorage.getItem(KEY); setSaved(!!k); setKey(k ?? ""); setModel(localStorage.getItem(MODEL) || DEFAULT_MODEL); }, []);

  const save = async () => {
    const k = key.trim();
    if (!/^[\w.-]{20,200}$/.test(k)) { setSay("This does not look like a Gemini key. Copy it again, completely."); return; }
    localStorage.setItem(KEY, k); localStorage.setItem(MODEL, model.trim() || DEFAULT_MODEL); setSaved(true);
    setSay("Testing the key…");
    try {
      const r = await askTutor({ mode: "test" });
      setSay(r.problem ? r.text : "It works. The teacher is ready in every exercise.");
    } catch (e) { setSay((e as Error).message); }
  };
  const forget = () => { localStorage.removeItem(KEY); setKey(""); setSaved(false); setSay("The key is deleted from this browser."); };

  return (
    <section className="tutor-key" aria-label="AI teacher">
      <h2>AI teacher</h2>
      <p>The teacher gives hints, explains lines and says why code is wrong. It uses Google Gemini with <b>your own free key</b>. Without a key, everything else works: lessons, hints, solutions and the explanations of errors.</p>
      <details className="fold"><summary>How to get a free key</summary>
        <ol>
          <li>Open <a href="https://aistudio.google.com/apikey" target="_blank" rel="noreferrer">aistudio.google.com/apikey</a> and sign in with a Google account.</li>
          <li>Choose <b>Create API key</b>, and copy it.</li>
          <li>Paste it below, and press <b>Save and test</b>.</li>
        </ol>
        <p className="small">The free use has a limit per minute and per day. Google may use what you send on the free tier to improve its products, so never send private information to the teacher.</p>
      </details>
      <label className="setting"><span><b>Gemini key</b></span><input type="password" autoComplete="off" spellCheck={false} value={key} onChange={(e) => setKey(e.target.value)} placeholder="Paste your key" /></label>
      <label className="setting"><span><b>Model</b></span><input spellCheck={false} value={model} onChange={(e) => setModel(e.target.value)} /></label>
      <div className="row"><button type="button" className="btn main" onClick={save}>Save and test</button>{saved && <button type="button" className="btn quiet" onClick={forget}>Delete the key</button>}</div>
      {say && <p role="status">{say}</p>}
      <p className="small muted">The key is saved only in this browser. For each question it passes through this platform to Google. It is never stored on the server or written to a log.</p>
    </section>
  );
}
