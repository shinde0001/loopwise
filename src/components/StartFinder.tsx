"use client";
import Link from "next/link";
import { useState } from "react";

const BEFORE = [
  ["beginner", "Never, or only a little"],
  ["intermediate", "I can write loops and functions by myself"],
  ["advanced", "I have built complete programs"],
] as const;
const GOAL = [
  ["c", "C", "Understand how computers really work", "C shows you what happens in memory, with nothing hidden."],
  ["cpp", "C++", "Make games or very fast software", "Many large game engines are written in C++."],
  ["python", "Python", "Work with data, websites or everyday tasks", "Python does a lot with few lines."],
  ["bash", "Bash", "Manage files, servers and repeated jobs", "Bash is how people talk to servers, and it turns many clicks into one line."],
  ["rust", "Rust", "Write fast programs that do not crash", "Rust checks your program before it runs, so whole families of mistakes cannot happen."],
  ["c", "C", "I do not know yet", "Many other languages borrowed their ideas and their look from C, so what you learn here helps you everywhere."],
] as const;

export function StartFinder({ ready }: { ready: string[] }) {
  const [level, setLevel] = useState<(typeof BEFORE)[number][0]>();
  const [goal, setGoal] = useState<number>();
  const g = goal === undefined ? undefined : GOAL[goal];
  const path = g && level ? `${g[0]}/${level}` : undefined;
  return (
    <>
      <h2 id="q-before">Have you written code before?</h2>
      <div role="radiogroup" aria-labelledby="q-before">{BEFORE.map(([id, say]) => <button key={id} type="button" role="radio" aria-checked={level === id} className="choice" onClick={() => setLevel(id)}>{say}</button>)}</div>
      <h2 id="q-goal" style={{ marginTop: "2rem" }}>What would you like to do?</h2>
      <div role="radiogroup" aria-labelledby="q-goal">{GOAL.map(([, , say], i) => <button key={say} type="button" role="radio" aria-checked={goal === i} className="choice" onClick={() => setGoal(i)}>{say}</button>)}</div>
      <div aria-live="polite">
        {g && path && (
          <div className="result good" style={{ marginTop: "2rem", padding: "1.2rem 1.4rem" }}>
            <b>Start with {g[1]} {level![0].toUpperCase() + level!.slice(1)}</b>
            <p>{g[3]}</p>
            {!ready.includes(path) && <p>These lessons are not written yet, but you can see the plan. The first lessons that are ready are in C Beginner.</p>}
            <div className="row" style={{ marginTop: "1rem" }}><Link className="btn main" href={`/learn/${path}`}>Open {g[1]} {level![0].toUpperCase() + level!.slice(1)}</Link>{!ready.includes(path) && <Link className="btn" href="/learn/c/beginner">Open C Beginner</Link>}</div>
          </div>
        )}
      </div>
    </>
  );
}
