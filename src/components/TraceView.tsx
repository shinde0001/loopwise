"use client";
import { useMemo, useState } from "react";
import type { Language, TraceResult, TraceStep, TraceValue, TraceVar } from "@/lib/runner/types";
import { CodeView } from "./CodeView";

type Names = Map<string, string>;

/** Address -> readable name, so a pointer shows "points to a[1]" instead of 0x7ffc... */
function nameAddresses(step: TraceStep): Names {
  const names: Names = new Map();
  const visit = (name: string, v: TraceValue) => {
    v.children?.forEach((c) => visit(/^\d+$/.test(c.name) ? `${name}[${c.name}]` : `${name}.${c.name}`, c.value));
    if (v.addr && !names.has(v.addr)) names.set(v.addr, name);
  };
  for (const v of step.globals) visit(v.name, v.value);
  for (const f of step.frames) for (const v of f.vars) visit(v.name, v.value);
  return names;
}

const show = (v: TraceValue, names: Names) =>
  v.target && !v.text.startsWith('"') ? `points to ${names.get(v.target) ?? "other memory"}` : v.text;

function Var({ v, before, names }: { v: TraceVar; before?: TraceVar; names: Names }) {
  const changed = !v.unset && (!before || before.unset || JSON.stringify(before.value) !== JSON.stringify(v.value));
  const kids = v.unset ? undefined : v.value.children;
  return (
    <div className={`var${changed ? " changed" : ""}${v.unset ? " unset" : ""}`}>
      <span>{v.name} <span className="muted small">{v.value.type}</span></span>
      <span className="val">{v.unset ? "no value yet" : show(v.value, names)}</span>
      {kids && <div className="cells">{kids.map((c, i) => <span key={i} className="cell"><small>{c.name || "·"}</small>{show(c.value, names)}</span>)}</div>}
    </div>
  );
}

const find = (s: TraceStep | undefined, frame: number, name: string) => s?.frames[frame]?.vars.find((v) => v.name === name);

/** Says in words what the last executed line did. */
export function narrate(steps: TraceStep[], at: number, stdout: string): string {
  const now = steps[at], before = steps[at - 1];
  const parts: string[] = [];
  if (before && now) {
    if (now.frames.length > before.frames.length) parts.push(`The function ${now.frames.at(-1)!.name} was called.`);
    if (now.frames.length < before.frames.length) parts.push(`The function ${before.frames.at(-1)!.name} has finished.`);
    now.frames.forEach((f, i) => f.vars.forEach((v) => {
      const old = find(before, i, v.name);
      if (v.unset || now.frames.length > before.frames.length && i === now.frames.length - 1) return;
      if (!old || old.unset) parts.push(`${v.name} is now ${v.value.text}.`);
      else if (old.value.text !== v.value.text) parts.push(`${v.name} changed from ${old.value.text} to ${v.value.text}.`);
    }));
    const gone = before.frames.length === now.frames.length ? before.frames.at(-1)!.vars.filter((v) => !find(now, now.frames.length - 1, v.name)) : [];
    for (const v of gone) parts.push(`${v.name} no longer exists.`);
  }
  if (before) {
    const printed = stdout.slice(before.outLen, now?.outLen ?? stdout.length);
    if (printed) parts.push(`Printed ${JSON.stringify(printed)}.`);
  }
  if (now) parts.push(`Next: line ${now.line}.`);
  return parts.join(" ");
}

export function TraceView({ trace, code, language }: { trace: TraceResult; code: string; language: Language }) {
  const [at, setAt] = useState(0);
  const { steps, stdout, end } = trace;
  const last = steps.length;
  const step = steps[Math.min(at, last - 1)];
  const finished = at === last;
  const names = useMemo(() => nameAddresses(step), [step]);
  const ending = {
    exit: "The program has finished.",
    crash: end.message ?? "The program crashed.",
    step_limit: "We stop here after 500 steps. If the program should have ended by now, look for a loop whose test never becomes false.",
    timeout: "The program took too long, so we stopped here.",
  }[end.kind];
  const before = at > 0 ? steps[at - 1] : undefined;

  return (
    <div>
      <div className="tools" role="group" aria-label="Step controls">
        <button type="button" className="btn" disabled={at === 0} onClick={() => setAt(at - 1)}>Back</button>
        <button type="button" className="btn main" disabled={finished} onClick={() => setAt(at + 1)}>Next</button>
        <input type="range" min={0} max={last} value={at} onChange={(e) => setAt(Number(e.target.value))} aria-label="Step" aria-valuetext={`Step ${at + 1} of ${last + 1}`} />
        <span className="small muted">Step {at + 1} of {last + 1}</span>
      </div>
      <p className="say-step" aria-live="polite">{finished ? `${narrate(steps, at, stdout)} ${ending}` : at === 0 ? `The program is about to start. Next: line ${step.line}.` : narrate(steps, at, stdout)}</p>
      <div className="trace">
        <CodeView code={code} language={language} active={finished ? undefined : step.line} label="Program. The highlighted line runs next." />
        <div className="state">
          {step.globals.length > 0 && <div className="frame"><h5>global</h5>{step.globals.map((v) => <Var key={v.name} v={v} before={before?.globals.find((x) => x.name === v.name)} names={names} />)}</div>}
          {step.frames.map((f, i) => (
            <div key={i} className={`frame${i === step.frames.length - 1 ? " top-frame" : ""}`}>
              <h5>{f.name}</h5>
              {f.vars.length ? f.vars.map((v) => <Var key={v.name} v={v} before={find(finished ? step : before, i, v.name)} names={names} />) : <div className="var unset"><span className="val">no variables yet</span></div>}
            </div>
          ))}
          <div className="small muted">Output so far</div>
          <pre className="out">{stdout.slice(0, finished ? stdout.length : step.outLen) || <span className="none">Nothing printed yet</span>}</pre>
        </div>
      </div>
    </div>
  );
}
