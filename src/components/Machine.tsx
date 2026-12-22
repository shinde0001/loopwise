"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import type { Language, TraceResult, TraceStep, TraceValue, TraceVar } from "@/lib/runner/types";
import { CodeView, type Hues } from "./CodeView";
import { Flap } from "./Flap";

type Names = Map<string, string>;
/** The name of one part: a[2], ages['Mira'] or point.x. */
const part = (whole: string, name: string) => (/^(-?\d+$|['"(])/.test(name) ? `${whole}[${name}]` : `${whole}.${name}`);
const HUES = 6;

/** Address -> readable name, so a pointer shows "points to a[1]" instead of 0x7ffc... */
function nameAddresses(step: TraceStep): Names {
  const names: Names = new Map();
  const visit = (name: string, v: TraceValue) => {
    v.children?.forEach((c) => visit(part(name, c.name), c.value));
    if (v.addr && !names.has(v.addr)) names.set(v.addr, name);
  };
  for (const v of step.globals) visit(v.name, v.value);
  for (const f of step.frames) for (const v of f.vars) visit(v.name, v.value);
  return names;
}

/** Every variable keeps one colour for the whole run, in the order they appear. */
function colourNames(steps: TraceStep[]): Hues {
  const hues: Hues = new Map();
  for (const s of steps) for (const v of [...s.globals, ...s.frames.flatMap((f) => f.vars)]) if (!hues.has(v.name)) hues.set(v.name, hues.size % HUES);
  return hues;
}

/** For `prices[i]` on the active line: which cell of which array is being used? */
function cellInUse(line: string, step: TraceStep): Map<string, number> {
  const vars = step.frames.at(-1)?.vars ?? [];
  const used = new Map<string, number>();
  for (const [, array, index] of line.matchAll(/(\w+)\[\s*(\w+)\s*\]/g)) {
    const i = /^\d+$/.test(index) ? Number(index) : Number(vars.find((v) => v.name === index && !v.unset)?.value.text ?? NaN);
    if (vars.some((v) => v.name === array && v.value.children) && Number.isInteger(i)) used.set(array, i);
  }
  return used;
}

const show = (v: TraceValue, names: Names) =>
  v.target && !v.text.startsWith('"') ? `points to ${names.get(v.target) ?? "other memory"}` : v.text;

function Var({ v, before, names, hue, used, twin }: { twin?: string; v: TraceVar; before?: TraceVar; names: Names; hue: number; used?: number }) {
  const fresh = !before || !!before.unset;
  const isNew = (now: TraceValue, old?: TraceValue) => !v.unset && (fresh || JSON.stringify(old) !== JSON.stringify(now));
  const kids = v.unset ? undefined : v.value.children;
  return (
    <div className={`var h${hue}`}>
      <span className="name">{v.name}</span>
      <span className="type">{v.value.type}{twin && `, the same one as ${twin}`}</span>
      <span className="place">
        {v.unset ? <span className="empty">no value yet</span>
          : kids?.length === 0 ? <span className="empty">empty</span>
          : kids?.[0]?.value.children ? <span className="table-cells">{kids.map((row, r) => (
            <span key={r} className="table-row"><small>{row.name}</small>{(row.value.children ?? []).map((c, i) => (
              <Flap key={i} text={show(c.value, names)} className={isNew(c.value, before?.value.children?.[r]?.value.children?.[i]?.value) ? "changed" : ""} />
            ))}</span>
          ))}</span>
          : kids ? kids.map((c, i) => (
            <span key={i} className={`cell${used === i ? " used" : ""}`}>
              <Flap text={show(c.value, names)} className={isNew(c.value, before?.value.children?.[i]?.value) ? "changed" : ""} />
              <small>{c.name || " "}</small>
            </span>
          ))
          : <Flap text={show(v.value, names)} className={isNew(v.value, before?.value) ? "changed" : ""} />}
      </span>
    </div>
  );
}

/** Every single place of a value, by name: total, a[2] or t[1][3]. */
function places(name: string, v: TraceValue, out = new Map<string, TraceValue>()) {
  if (v.children && !v.text.startsWith('"')) v.children.forEach((c) => places(part(name, c.name), c.value, out));
  else out.set(name, v);
  return out;
}

/** Two variables may share a name, so the address decides. */
const find = (s: TraceStep | undefined, frame: number, v: TraceVar) =>
  s?.frames[frame]?.vars.find((x) => x.name === v.name && (!x.value.addr || !v.value.addr || x.value.addr === v.value.addr));

/** The first other name of the same list, dictionary or object: a change through one name shows under both. */
const twins = (s: TraceStep, frame: number, v: TraceVar) => {
  if (!v.value.same) return undefined;
  for (const [i, f] of s.frames.entries()) for (const x of f.vars) {
    if (i === frame && x.name === v.name) return undefined;
    if (x.value.same === v.value.same) return i === frame ? x.name : `${x.name} in ${f.name}`;
  }
};

/** Says in words what the last executed line did. */
export function narrate(steps: TraceStep[], at: number, stdout: string): string {
  const now = steps[at], before = steps[at - 1];
  const parts: string[] = [];
  const text = (v: TraceVar, s: TraceStep) => show(v.value, nameAddresses(s));
  if (before && now) {
    if (now.frames.length > before.frames.length) parts.push(`The function ${now.frames.at(-1)!.name} was called.`);
    if (now.frames.length < before.frames.length) parts.push(`The function ${before.frames.at(-1)!.name} has finished.`);
    now.frames.forEach((f, i) => f.vars.forEach((v) => {
      const old = find(before, i, v);
      if (v.unset || now.frames.length > before.frames.length && i === now.frames.length - 1) return;
      if (!old || old.unset) parts.push(v.value.children && !v.value.text.startsWith('"') ? `${v.name} now has its first values.` : text(v, now).startsWith("points") ? `${v.name} now ${text(v, now)}.` : `${v.name} is now ${text(v, now)}.`);
      else if (v.value.children && !v.value.text.startsWith('"')) {
        const was = places(v.name, old.value);
        const moved = [...places(v.name, v.value)].filter(([n, x]) => was.get(n)?.text !== x.text);
        const left = [...was.keys()].filter((n) => !places(v.name, v.value).has(n)).length;
        if (left) parts.push(`${v.name} now has ${v.value.children.length} item${v.value.children.length === 1 ? "" : "s"}.`);
        else if (moved.length > 3) parts.push(`${moved.length} places of ${v.name} changed.`);
        else for (const [n, x] of moved) parts.push(was.has(n) ? `${n} changed from ${show(was.get(n)!, nameAddresses(before))} to ${show(x, nameAddresses(now))}.` : `${n} is new: ${show(x, nameAddresses(now))}.`);
      }
      else if (old.value.text !== v.value.text) parts.push(text(v, now).startsWith("points") ? `${v.name} now ${text(v, now)}.` : `${v.name} changed from ${text(old, before)} to ${text(v, now)}.`);
    }));
    const gone = before.frames.length === now.frames.length ? before.frames.at(-1)!.vars.filter((v) => !find(now, now.frames.length - 1, v)) : [];
    for (const v of gone) parts.push(`${v.name} no longer exists.`);
  }
  if (before) {
    const printed = stdout.slice(before.outLen, now?.outLen ?? stdout.length);
    if (printed) parts.push(`Printed ${JSON.stringify(printed)}.`);
  }
  if (now) parts.push(`Next: line ${now.line}.`);
  return parts.join(" ");
}

interface Props {
  trace: TraceResult; code: string; language: Language;
  /** Sentences written for this program. Without them, the changes are described. */
  say?: string[];
  /** Plays by itself while visible, until the reader takes over. */
  auto?: boolean;
}

export function Machine({ trace, code, language, say, auto = false }: Props) {
  const [at, setAt] = useState(0);
  const [playing, setPlaying] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const { steps, stdout, end } = trace;
  const last = steps.length;
  const step = steps[Math.min(at, last - 1)];
  const finished = at === last;
  const names = useMemo(() => nameAddresses(step), [step]);
  const hues = useMemo(() => colourNames(steps), [steps]);
  const used = finished ? new Map<string, number>() : cellInUse(code.split("\n")[step.line - 1] ?? "", step);
  const before = finished ? step : at > 0 ? steps[at - 1] : undefined;

  useEffect(() => {
    if (!auto || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setPlaying(true); o.disconnect(); } }, { threshold: 0.45 });
    o.observe(box.current!);
    return () => o.disconnect();
  }, [auto]);
  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => setAt(finished ? 0 : at + 1), finished ? 4500 : 1900);
    return () => clearTimeout(t);
  }, [playing, at, finished]);

  const go = (n: number) => { setPlaying(false); setAt(n); };
  const ending = {
    exit: "The program has finished.",
    crash: end.message ?? "The program crashed.",
    step_limit: "We stop here after 500 steps. If the program should have ended by now, look for a loop whose test never becomes false.",
    timeout: "The program took too long, so we stopped here.",
  }[end.kind];
  const words = say ? say[at] : finished ? `${narrate(steps, at, stdout)} ${ending}` : at === 0 ? `The program is about to start. Next: line ${step.line}.` : narrate(steps, at, stdout);
  const printed = stdout.slice(0, finished ? stdout.length : step.outLen);

  return (
    <div className="machine" ref={box}>
      <p className="words" aria-live={playing ? "off" : "polite"}>{words}</p>
      <div className="inner">
        <CodeView code={code} language={language} hues={hues} active={finished ? undefined : step.line} label="Program. The highlighted line runs next." />
        <div className="memory" role="group" aria-label="Memory">
          {step.globals.length > 0 && <div className="frame"><h5>global</h5>{step.globals.map((v) => <Var key={v.name} v={v} hue={hues.get(v.name) ?? 0} before={before?.globals.find((x) => x.name === v.name)} names={names} />)}</div>}
          {step.frames.map((f, i) => (
            <div key={i} className={`frame${i === step.frames.length - 1 ? " top-frame" : ""}`}>
              {step.frames.length > 1 && <h5>{f.name}</h5>}
              {f.vars.length ? f.vars.map((v) => <Var key={`${v.name}${v.value.addr ?? ""}`} v={v} hue={hues.get(v.name) ?? 0} before={find(before, i, v)} names={names} twin={twins(step, i, v)} used={i === step.frames.length - 1 ? used.get(v.name) : undefined} />) : <p className="none">Memory is still empty.</p>}
            </div>
          ))}
          <div className="screen"><span>Screen</span><pre>{printed || " "}</pre></div>
        </div>
      </div>
      <div className="controls" role="group" aria-label="Step controls">
        {auto && <button type="button" className="btn" onClick={() => setPlaying(!playing)}>{playing ? "Pause" : "Play"}</button>}
        <button type="button" className="btn" disabled={at === 0} onClick={() => go(at - 1)}>Back</button>
        <button type="button" className="btn main" disabled={finished} onClick={() => go(at + 1)}>Next</button>
        <input type="range" min={0} max={last} value={at} onChange={(e) => go(Number(e.target.value))} aria-label="Step" aria-valuetext={`Step ${at + 1} of ${last + 1}`} />
        <span className="count">Step {at + 1} of {last + 1}</span>
      </div>
    </div>
  );
}
