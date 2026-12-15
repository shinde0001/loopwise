import type { Metadata } from "next";
import Link from "next/link";
import { Sign } from "@/components/Tiles";
import { requireUser } from "@/lib/auth";
import { getCourse, getTasks, lessonKey } from "@/lib/content/load";
import { courseStates, taskState } from "@/lib/mastery/progress";
import { reviews } from "@/lib/mastery/review";
import { progress, words } from "@/lib/mastery/stats";

export const metadata: Metadata = { title: "Progress" };
export const dynamic = "force-dynamic";
const L = "c", LV = "beginner";

export default async function Progress() {
  const user = await requireUser();
  const course = getCourse(L, LV)!;
  const states = courseStates(user.id, L, LV, course);
  const tasks = getTasks(L, LV).map((t) => ({ t, s: taskState(user.id, t, states) }));
  const p = progress(user.id, L, LV);
  const r = reviews(user.id);
  const done = (id: string) => states[id] === "done";
  const lessons = course.modules.flatMap((m) => m.lessons);
  const href = (lesson: string) => `/learn/${L}/${LV}/${lesson}`;
  const passedReviews = r.all.reduce((n, x) => n + x.step, 0);
  const badges = [
    { name: "First program", how: "Complete “Your first C program”.", got: done("first-program") },
    { name: "Bug fixer", how: "Solve 10 exercises after a first try that failed.", got: p.solvedAfterMistake >= 10, at: `${Math.min(p.solvedAfterMistake, 10)} of 10` },
    { name: "Loops", how: "Complete every lesson of the module Repetition.", got: course.modules.find((m) => m.title === "Repetition")!.lessons.every((x) => done(x.id)) },
    { name: "Builder", how: "Finish a project.", got: tasks.some((x) => x.t.kind === "project" && x.s === "done") },
    { name: "Problem solver", how: "Solve three logic challenges.", got: tasks.filter((x) => x.t.kind === "challenge" && x.s === "done").length >= 3 },
    { name: "It stays", how: "Pass 10 reviews.", got: passedReviews >= 10, at: `${Math.min(passedReviews, 10)} of 10` },
    { name: "Steady", how: "Learn on 7 days in a row. One rest day a week is allowed.", got: p.streak >= 7, at: `${Math.min(p.streak, 7)} of 7` },
  ];
  const pct = (x: number) => `${Math.round(x * 100)}%`;
  return (
    <main id="main">
      <section className="cover"><Sign title="Progress" lines={["Progress"]} /></section>
      <div className="wrap section progress">
        <div className="stats">
          <div><b>{lessons.filter((x) => done(x.id)).length}</b><span>of {lessons.length} lessons complete</span></div>
          <div><b>{p.exercisesSolved}</b><span>exercises solved</span></div>
          <div><b>{p.xp}</b><span>points, for answers and solutions that were right</span></div>
          <div><b>{p.streak}</b><span>{p.streak === 1 ? "day" : "days"} in a row</span></div>
          <div><b>{r.due.length}</b><span>{r.due.length ? <Link href="/review">reviews due now</Link> : "reviews due now"}</span></div>
        </div>

        <section><h2>Practise these again</h2>
          {p.weak.length ? <ul className="topics">{p.weak.slice(0, 8).map((c) => <li key={c.name}><span><b>{words(c.name)}</b><small>from “{c.title}”, {pct(c.mastery)} right lately</small></span><Link className="btn" href={href(c.lesson)}>Open the lesson</Link></li>)}</ul>
            : <p className="muted">No weak topics so far. They appear here when several answers about the same idea are wrong.</p>}
        </section>

        <section><h2>Mistakes that came back</h2>
          {p.mistakes.length ? <ul className="topics">{p.mistakes.map((m) => <li key={m.name}><span><b>{words(m.name)}</b><small>{m.count} times, first in “{m.title}”</small></span><Link className="btn quiet" href={href(m.lesson)}>Read about it</Link></li>)}</ul>
            : <p className="muted">No mistake has happened twice yet.</p>}
        </section>

        <section><h2>What you know well</h2>
          {p.strong.length ? <p className="chips">{p.strong.slice(0, 16).map((c) => <span key={c.name} className="chip">{words(c.name)}</span>)}</p>
            : <p className="muted">Topics appear here after several right answers about the same idea.</p>}
        </section>

        <section><h2>Badges</h2>
          <ul className="badges">{badges.map((b) => <li key={b.name} className={b.got ? "got" : ""}><b>{b.name}</b><span>{b.how}</span><small>{b.got ? "Earned" : b.at ?? "Not yet"}</small></li>)}</ul>
          <p className="small muted">Badges are given for things you can do, never for clicking.</p>
        </section>
      </div>
    </main>
  );
}
