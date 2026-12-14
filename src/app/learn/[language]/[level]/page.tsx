import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LevelArt } from "@/components/Art";
import { currentUser } from "@/lib/auth";
import { getCourse, getLanguages, readLesson } from "@/lib/content/load";
import { LEVELS } from "@/lib/content/schema";
import { courseStates, type LessonState } from "@/lib/mastery/progress";

type Props = { params: Promise<{ language: string; level: string }> };
const LABEL: Record<LessonState, string> = { done: "Complete", started: "Continue", open: "Ready", locked: "Finish the lesson before it first", planned: "Coming soon" };

function find(language: string, level: string) {
  const l = getLanguages().find((x) => x.id === language);
  const i = LEVELS.findIndex((x) => x === level);
  return l && i >= 0 ? { l, i, name: `${l.name} ${level[0].toUpperCase()}${level.slice(1)}`, plan: l.levels[LEVELS[i]] } : null;
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { language, level } = await params;
  return { title: find(language, level)?.name };
}

export default async function LevelPage({ params }: Props) {
  const { language, level } = await params;
  const page = find(language, level);
  if (!page) notFound();
  const { l, i, name, plan } = page;
  const course = getCourse(language, level);
  const user = await currentUser();
  const states = course ? courseStates(user?.id ?? null, language, level, course) : {};
  const lessons = course?.modules.flatMap((m) => m.lessons) ?? [];
  const current = lessons.find((x) => states[x.id] === "started" || states[x.id] === "open");
  const done = Object.values(states).filter((s) => s === "done").length;

  return (
    <main id="main" className="wrap catalog">
      <Link className="back" href={`/learn/${language}`}>← Work with {l.name}</Link>
      <header className="intro">
        <div className={`tile tint-${l.id}`}><LevelArt height={(i + 1) as 1 | 2 | 3} /></div>
        <div>
          <h1>{name}</h1><p>{course?.intro ?? plan.say}</p>
          {current && <Link className="btn main" href={`/learn/${language}/${level}/${current.id}`}>{states[current.id] === "started" ? "Continue" : "Start"} with {current.title} →</Link>}
          {course && <span className="small muted" style={{ marginLeft: current ? "1rem" : 0 }}>{done} of {lessons.length} lessons complete</span>}
        </div>
      </header>
      {course?.modules.map((m) => (
        <section key={m.title} className="group">
          <h2>{m.title}</h2>
          <p>You repair: {m.system[0].toLowerCase() + m.system.slice(1)}</p>
          <ol className="cards">
            {m.lessons.map((x) => {
              const s = states[x.id];
              const lesson = s === "planned" ? null : readLesson(language, level, x.id);
              const go = lesson && s !== "locked";
              return (
                <li key={x.id} className={`card ${lesson ? "big" : ""} ${go ? "" : "off"} ${s}`}>
                  <div className={`pic tint-${l.id}`} aria-hidden>{m.glyph}</div>
                  <div className="text"><h3>{go ? <Link href={`/learn/${language}/${level}/${x.id}`}>{x.title}</Link> : x.title}</h3>{lesson && <p>{lesson.tagline}</p>}<p className="meta">{lesson ? `Lesson · ${lesson.minutes} min · ` : ""}{LABEL[s]}</p></div>
                </li>
              );
            })}
            {m.project && <li className="card off"><div className="pic tint-cpp" aria-hidden>{"{ }"}</div><div className="text"><h3>{m.project}</h3><p className="meta">Project · Coming soon</p></div></li>}
          </ol>
        </section>
      ))}
      {!course && (
        <section>
          <h2>What you will learn</h2>
          <p className="muted">These lessons are not written yet. This is the plan, in learning order.</p>
          <ol className="cards">{plan.topics.map((t, n) => <li key={t} className="card off"><div className={`pic tint-${l.id}`} aria-hidden>{n + 1}</div><div className="text"><h3>{t}</h3><p className="meta">Coming later</p></div></li>)}</ol>
        </section>
      )}
    </main>
  );
}
