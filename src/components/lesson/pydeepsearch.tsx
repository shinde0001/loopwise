"use client";
import { useState } from "react";
import { count, Goals } from "./start";

/* Interactive parts for the Python Deep Learning lessons on search and on AI services. The unit test compares the calculations with a real Python run. */

function useGoals() {
  const [won, setWon] = useState(new Set<string>());
  const reach = (...goals: (string | false)[]) => {
    const found = goals.filter((g): g is string => !!g);
    if (found.length) setWon((w) => new Set([...w, ...found]));
  };
  return [won, reach] as const;
}

/* ---------- Finding by meaning: two arrows ---------- */
export type Arrow = readonly [number, number];
export const QUESTION: Arrow = [3, 4];
export const dot = (a: Arrow, b: Arrow) => a[0] * b[0] + a[1] * b[1];
export const lengthOf = (a: Arrow) => Math.sqrt(dot(a, a));
/** null when one arrow has no length, so no direction. */
export const cosine = (a: Arrow, b: Arrow) => {
  const lengths = lengthOf(a) * lengthOf(b);
  return lengths === 0 ? null : dot(a, b) / lengths;
};
const ARROW_GOALS = [["same", "Find a page other than (3, 4) with a cosine of exactly 1."], ["right", "Find a page with a cosine of 0."], ["dot", "Find a page with a dot product above 30 and a cosine below 1."], ["opposite", "Find a page with a cosine of -1."]] as const;
export function arrowGoals(page: Arrow) {
  const c = cosine(QUESTION, page);
  if (c === null) return [];
  return [
    Math.abs(c - 1) < 1e-9 && (page[0] !== QUESTION[0] || page[1] !== QUESTION[1]) && "same",
    Math.abs(c) < 1e-9 && "right",
    dot(QUESTION, page) > 30 && c < 1 - 1e-9 && "dot",
    Math.abs(c + 1) < 1e-9 && "opposite",
  ].filter((g): g is string => !!g);
}

export function ArrowLabDeep() {
  const [page, setPage] = useState<Arrow>([1, 1]);
  const [won, reach] = useGoals();
  const move = (i: 0 | 1, by: number) => {
    const next: [number, number] = [page[0], page[1]];
    next[i] = Math.max(-9, Math.min(9, next[i] + by));
    setPage(next);
    reach(...arrowGoals(next));
  };
  const c = cosine(QUESTION, page);
  const at = (a: Arrow) => ({ x: 100 + a[0] * 10, y: 100 - a[1] * 10 });
  const arrow = (a: Arrow, colour: string, dashed: boolean) => {
    const p = at(a);
    return <>
      <line x1={100} y1={100} x2={p.x} y2={p.y} stroke={colour} strokeWidth={3} strokeDasharray={dashed ? "6 3" : undefined} />
      <circle cx={p.x} cy={p.y} r={4} fill={colour} />
    </>;
  };
  return (
    <section className="box turn lab" aria-label="Arrow lab">
      <div className="head"><span>Turn the page arrow</span>{count(won, ARROW_GOALS)}</div>
      <div className="pad">
        {(["money", "bike"] as const).map((name, i) => (
          <div key={name} className="row" role="group" aria-label={`The ${name} number of the page`}>
            <span className="mono">page {name} <b>{page[i]}</b></span>
            <button type="button" className="btn quiet" onClick={() => move(i as 0 | 1, -1)}>{name} down</button>
            <button type="button" className="btn quiet" onClick={() => move(i as 0 | 1, 1)}>{name} up</button>
          </div>
        ))}
        <svg viewBox="0 0 200 200" width="240" height="240" role="img" aria-label={`Question arrow to 3, 4. Page arrow to ${page[0]}, ${page[1]}.`} style={{ maxWidth: "100%" }}>
          <line x1={0} y1={100} x2={200} y2={100} stroke="var(--line)" />
          <line x1={100} y1={0} x2={100} y2={200} stroke="var(--line)" />
          {arrow(QUESTION, "var(--ink)", false)}
          {arrow(page, "var(--now)", true)}
        </svg>
        <p className="muted">The solid arrow is the question (3, 4). The dashed arrow is the page. Money goes to the right, bike goes up.</p>
        <p className="lab-says" aria-live="polite">
          Dot product: {dot(QUESTION, page)}. Lengths: {lengthOf(QUESTION).toFixed(0)} and {lengthOf(page).toFixed(2)}.{" "}
          {c === null ? "The page has no direction, so there is no cosine." : <>Cosine similarity: <b>{Number(c.toFixed(2)) === 0 ? "0.00" : c.toFixed(2)}</b></>}
        </p>
        <Goals items={ARROW_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- A small search engine: the lowest score ---------- */
/** Best score on the 12 tuning questions of the lesson, and whether a page exists for them. */
export const TUNE_SCORES: readonly (readonly [question: string, score: number, hasPage: boolean])[] = [
  ["my wheel has no air", 0.23, true], ["I was billed twice, I want a refund", 0.655, true], ["update my payment details", 0.511, true], ["somebody took the bicycle", 0.534, true],
  ["there is no free dock to return it", 0.293, true], ["I want to stop being a member", 0.428, true], ["I forgot my bag", 0.218, true], ["when can I talk to someone", 0.239, true],
  ["what is the weather tomorrow", 0.065, false], ["the chain came off", 0.224, false], ["can I bring my dog", 0.18, false], ["how old must I be to ride", 0.252, false],
];
/** Counts for one limit. The first page is right for every question that has a page. */
export function outcomes(limit: number) {
  const n = { right: 0, missed: 0, declined: 0, madeUp: 0 };
  for (const [, score, hasPage] of TUNE_SCORES) n[hasPage ? (score >= limit ? "right" : "missed") : score >= limit ? "madeUp" : "declined"]++;
  return n;
}
const LIMIT_GOALS = [["all", "Find a limit that answers all 8 questions with a page."], ["none", "Find a limit that makes up no answer."], ["both", "Keep all 8, and decline 2 of the others."]] as const;
export function limitGoals(limit: number) {
  const n = outcomes(limit);
  return [n.right === 8 && "all", n.madeUp === 0 && "none", n.right === 8 && n.declined >= 2 && "both"].filter((g): g is string => !!g);
}

export function ThresholdLabDeep() {
  const [step, setStep] = useState(0);
  const [won, reach] = useGoals();
  const limit = step / 100;
  const n = outcomes(limit);
  const turn = (s: number) => { setStep(s); reach(...limitGoals(s / 100)); };
  return (
    <section className="box turn lab" aria-label="Lowest score lab">
      <div className="head"><span>Move the lowest score</span>{count(won, LIMIT_GOALS)}</div>
      <div className="pad">
        <label className="row">
          <span className="mono">lowest score <b>{limit.toFixed(2)}</b></span>
          <input type="range" min={0} max={40} value={step} onChange={(e) => turn(Number(e.target.value))} />
        </label>
        <ul>
          {TUNE_SCORES.map(([q, score, hasPage]) => (
            <li key={q}>
              <span className="mono">{score.toFixed(3)}</span> {q}{" "}
              <b>{score >= limit ? (hasPage ? "answered" : "made-up answer") : hasPage ? "missed" : "declined"}</b>
            </li>
          ))}
        </ul>
        <p className="lab-says" aria-live="polite">Answered: {n.right}. Missed: {n.missed}. Declined: {n.declined}. Made up: {n.madeUp}.</p>
        <Goals items={LIMIT_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Prompts: which parts the request has ---------- */
export interface PromptParts { facts: boolean; wayOut: boolean }
export const FACT = "Lost things are kept for 30 days.";
export const PROMPT_QUESTIONS = { bag: "How long are lost things kept?", helmet: "Do you sell helmets?" } as const;
export type PromptQuestion = keyof typeof PROMPT_QUESTIONS;
/** What the stand-in of the lesson replies to these two questions. */
export function standInReply(parts: PromptParts, question: PromptQuestion) {
  if (parts.facts && question === "bag") return FACT;
  if (parts.wayOut) return "I do not know.";
  return "Yes, of course. That is free for all members.";
}
export function promptText(parts: PromptParts, question: PromptQuestion) {
  const lines = ["You answer questions of members of a bike hire service."];
  if (parts.wayOut) lines.push("Use only the facts. If they do not answer, reply: I do not know.");
  if (parts.facts) lines.push("<facts>", FACT, "</facts>");
  lines.push("<question>", PROMPT_QUESTIONS[question], "</question>");
  return lines.join("\n");
}
const PROMPT_GOALS = [["invent", "Make the stand-in invent an answer."], ["right", "Get the right answer about lost things."], ["honest", "Get an honest answer about helmets."]] as const;
export function promptGoals(parts: PromptParts, question: PromptQuestion) {
  const reply = standInReply(parts, question);
  return [reply.startsWith("Yes") && "invent", question === "bag" && reply === FACT && "right", question === "helmet" && reply === "I do not know." && "honest"].filter((g): g is string => !!g);
}

export function PromptLabDeep() {
  const [parts, setParts] = useState<PromptParts>({ facts: false, wayOut: false });
  const [question, setQuestion] = useState<PromptQuestion>("bag");
  const [sent, setSent] = useState<string | null>(null);
  const [won, reach] = useGoals();
  const change = (p: PromptParts, q: PromptQuestion) => { setParts(p); setQuestion(q); setSent(null); };
  return (
    <section className="box turn lab" aria-label="Prompt lab">
      <div className="head"><span>Build the request</span>{count(won, PROMPT_GOALS)}</div>
      <div className="pad">
        <div className="row" role="group" aria-label="Question">
          {(Object.keys(PROMPT_QUESTIONS) as PromptQuestion[]).map((q) => (
            <button key={q} type="button" className={q === question ? "btn" : "btn quiet"} aria-pressed={q === question} onClick={() => change(parts, q)}>{PROMPT_QUESTIONS[q]}</button>
          ))}
        </div>
        <div className="row">
          <label><input type="checkbox" checked={parts.facts} onChange={(e) => change({ ...parts, facts: e.target.checked }, question)} /> add the fact</label>
          <label><input type="checkbox" checked={parts.wayOut} onChange={(e) => change({ ...parts, wayOut: e.target.checked }, question)} /> add the way out</label>
        </div>
        <pre className="out" role="region" aria-label="The request" tabIndex={0}>{promptText(parts, question)}</pre>
        <button type="button" className="btn" onClick={() => { setSent(standInReply(parts, question)); reach(...promptGoals(parts, question)); }}>Send to the stand-in</button>
        <p className="lab-says" aria-live="polite">{sent === null ? "Not sent yet." : <>Reply: <b>{sent}</b></>}</p>
        <Goals items={PROMPT_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Costs: tokens, prices, and a chat that sends its history ---------- */
export const INPUT_PRICE = 200, OUTPUT_PRICE = 1000; // made-up cents per million tokens, as in the lesson
export const requestCost = (input: number, output: number) => (input * INPUT_PRICE + output * OUTPUT_PRICE) / 1_000_000;
export const monthCost = (perDay: number, input: number, output: number) => requestCost(input, output) * perDay * 30;
/** Input tokens of a whole chat: each turn adds 100 tokens of history and sends 50 new ones. */
export const chatInput = (turns: number) => Array.from({ length: turns }, (_, i) => i * 100 + 50).reduce((a, b) => a + b, 0);
const COST_GOALS = [["cheap", "Keep a month under 3000 cents with at least 1000 requests a day."], ["output", "Make the reply cost more than what you send."], ["chat", "Make a chat send 20,000 tokens or more."]] as const;
export function costGoals(perDay: number, input: number, output: number, turns: number) {
  return [perDay >= 1000 && monthCost(perDay, input, output) < 3000 && "cheap", output * OUTPUT_PRICE > input * INPUT_PRICE && "output", chatInput(turns) >= 20000 && "chat"].filter((g): g is string => !!g);
}

export function CostLabDeep() {
  const [v, setV] = useState({ perDay: 1000, input: 500, output: 100, turns: 2 });
  const [won, reach] = useGoals();
  const slider = (key: keyof typeof v, label: string, min: number, max: number, step: number) => (
    <label className="row">
      <span className="mono">{label} <b>{v[key]}</b></span>
      <input type="range" min={min} max={max} step={step} value={v[key]} onChange={(e) => {
        const next = { ...v, [key]: Number(e.target.value) };
        setV(next);
        reach(...costGoals(next.perDay, next.input, next.output, next.turns));
      }} />
    </label>
  );
  return (
    <section className="box turn lab" aria-label="Cost lab">
      <div className="head"><span>What will it cost?</span>{count(won, COST_GOALS)}</div>
      <div className="pad">
        {slider("perDay", "requests a day", 100, 5000, 100)}
        {slider("input", "tokens sent", 50, 2000, 50)}
        {slider("output", "tokens back", 10, 500, 10)}
        <p className="lab-says" aria-live="polite">One request: {requestCost(v.input, v.output).toFixed(3)} cents. A month of 30 days: <b>{Math.round(monthCost(v.perDay, v.input, v.output))}</b> cents. Prices are made up: 200 in and 1000 out, per million tokens.</p>
        {slider("turns", "turns in one chat", 1, 30, 1)}
        <p className="lab-says" aria-live="polite">The chat sends <b>{chatInput(v.turns)}</b> input tokens for {v.turns * 50} tokens of new messages.</p>
        <Goals items={COST_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Errors of a service: retries with growing waits ---------- */
export const RETRY_STATUS = [429, 500, 504, 529];
/** `script` holds what the service does at each call: "ok" or a status. When it runs out, the service answers. */
export function simulate(script: readonly string[], tries: number) {
  const log: string[] = [];
  let delay = 1, waited = 0;
  for (let attempt = 1; attempt <= tries; attempt++) {
    const item = script[attempt - 1] ?? "ok";
    if (item === "ok") return { log, result: "answered", calls: attempt, waited };
    const status = Number(item);
    if (!RETRY_STATUS.includes(status) || attempt === tries) return { log, result: `gave up on ${status}`, calls: attempt, waited };
    log.push(`error ${status}, wait ${delay} s`);
    waited += delay;
    delay *= 2;
  }
  return { log, result: "no tries", calls: 0, waited };
}
export const SCRIPTS = { "busy twice": ["529", "529"], "wrong key": ["401"], "long outage": ["529", "529", "529", "529", "529", "529"], "too fast once": ["429"] } as const;
const RETRY_GOALS = [["through", "Get an answer after at least two failures."], ["stop", "See an error that is not retried."], ["give", "See the program give up after several tries."]] as const;
export function retryGoals(script: readonly string[], tries: number) {
  const r = simulate(script, tries);
  return [r.result === "answered" && r.calls >= 3 && "through", r.calls === 1 && r.result === "gave up on 401" && tries > 1 && "stop", r.calls >= 3 && r.result.startsWith("gave up") && "give"].filter((g): g is string => !!g);
}

export function RetryLabDeep() {
  const [name, setName] = useState<keyof typeof SCRIPTS>("busy twice");
  const [tries, setTries] = useState(2);
  const [ran, setRan] = useState<ReturnType<typeof simulate> | null>(null);
  const [won, reach] = useGoals();
  return (
    <section className="box turn lab" aria-label="Retry lab">
      <div className="head"><span>A bad day for the service</span>{count(won, RETRY_GOALS)}</div>
      <div className="pad">
        <div className="row" role="group" aria-label="What the service does">
          {(Object.keys(SCRIPTS) as (keyof typeof SCRIPTS)[]).map((n) => (
            <button key={n} type="button" className={n === name ? "btn" : "btn quiet"} aria-pressed={n === name} onClick={() => { setName(n); setRan(null); }}>{n}</button>
          ))}
        </div>
        <label className="row">
          <span className="mono">tries allowed <b>{tries}</b></span>
          <input type="range" min={1} max={5} value={tries} onChange={(e) => { setTries(Number(e.target.value)); setRan(null); }} />
        </label>
        <button type="button" className="btn" onClick={() => { setRan(simulate(SCRIPTS[name], tries)); reach(...retryGoals(SCRIPTS[name], tries)); }}>Send the question</button>
        <div aria-live="polite">
          {ran === null ? <p className="lab-says">Nothing sent yet.</p> : <>
            <ul>{ran.log.map((l, i) => <li key={i} className="mono">{l}</li>)}</ul>
            <p className="lab-says"><b>{ran.result}</b> after {ran.calls} {ran.calls === 1 ? "call" : "calls"} and {ran.waited} s of waiting.</p>
          </>}
        </div>
        <Goals items={RETRY_GOALS} won={won} />
      </div>
    </section>
  );
}
