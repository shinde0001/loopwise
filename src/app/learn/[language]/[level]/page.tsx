import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Sign } from "@/components/Tiles";
import { currentUser } from "@/lib/auth";
import { getCourse, getLanguages, getTasks, readLesson, type Task } from "@/lib/content/load";
import { LEVEL_NAMES, LEVELS } from "@/lib/content/schema";
import { courseStates, taskState, type LessonState } from "@/lib/mastery/progress";

type Props = { params: Promise<{ language: string; level: string }>; searchParams: Promise<{ closed?: string }> };
const LABEL: Record<LessonState, string> = { done: "Complete", started: "Continue", open: "Ready", locked: "Complete the lesson before it", planned: "Coming soon" };

function find(language: string, level: string) {
  const l = getLanguages().find((x) => x.id === language);
  const lv = LEVELS.find((x) => x === level);
  const plan = l && lv && l.levels[lv];
  return l && lv && plan ? { l, levelName: LEVEL_NAMES[lv], name: `${l.name} ${LEVEL_NAMES[lv]}`, plan } : null;
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { language, level } = await params;
  return { title: find(language, level)?.name };
}

export default async function LevelPage({ params, searchParams }: Props) {
  const { language, level } = await params;
  const { closed } = await searchParams;
  const page = find(language, level);
  if (!page) notFound();
  const { l, levelName, name, plan } = page;
  const course = getCourse(language, level);
  const user = await currentUser();
  const states = course ? courseStates(user?.id ?? null, language, level, course) : {};
  const lessons = course?.modules.flatMap((m) => m.lessons) ?? [];
  const current = lessons.find((x) => states[x.id] === "started" || states[x.id] === "open");
  const tasks = course ? getTasks(language, level) : [];
  const closedLesson = lessons.find((x) => x.id === closed && states[x.id] === "locked") ?? tasks.find((t) => t.id === closed);
  const done = Object.values(states).filter((s) => s === "done").length;
  const written = Object.values(states).filter((s) => s !== "planned").length;

  const row = (t: Task) => {
    const s = taskState(user?.id ?? null, t, states);
    return (
      <li key={t.id} className={s}>
        <div><h3>{s === "locked" ? t.title : <Link href={`/learn/${language}/${level}/task/${t.id}`}>{t.title}</Link>}</h3><p>{t.tagline}</p></div>
        <span>{t.kind === "project" && "Project, "}{t.minutes} min, {s === "locked" ? `after “${lessons.find((l) => l.id === t.after)?.title}”` : LABEL[s].toLowerCase()}</span>
      </li>
    );
  };

  return (
    <main id="main">
      <section className="cover">
        <div className="wrap"><Link className="back" href={`/learn/${language}`}>← {l.name}</Link></div>
        <Sign title={name} lines={[l.name, levelName]} />
        <div className="wrap">
          <p className="big">{course?.intro ?? plan.say}</p>
          {course && !written && <p>This level is planned. Its lessons are not written yet. Below you see all its topics, in order.</p>}
          {course && written > 0 && <p>{done} of {lessons.length} lessons complete. {written < lessons.length && `${written} ready to study now, the others are being written.`}</p>}
          {closedLesson && current && <p role="status"><b>“{closedLesson.title}” is still closed.</b> Each lesson builds on the one before it, so it opens when you have completed the lessons above it. Your place is “{current.title}”.</p>}
          {current && <Link className="btn main" href={`/learn/${language}/${level}/${current.id}`}>{states[current.id] === "started" ? "Continue" : "Start"} with “{current.title}”</Link>}
        </div>
      </section>

      <div className="wrap syllabus">
        {course?.modules.map((m) => (
          <section key={m.title}>
            <div className="about"><h2>{m.title}</h2><p>At work: {m.work[0].toLowerCase() + m.work.slice(1)}</p></div>
            <ol>
              {m.lessons.map((x) => {
                const s = states[x.id];
                const lesson = s === "planned" ? null : readLesson(language, level, x.id);
                const go = lesson && s !== "locked";
                return (
                  <li key={x.id} className={s}>
                    <div><h3>{go ? <Link href={`/learn/${language}/${level}/${x.id}`}>{x.title}</Link> : x.title}</h3>{lesson && <p>{lesson.tagline}</p>}</div>
                    {lesson ? <span>{lesson.minutes} min, {LABEL[s].toLowerCase()}</span> : <span className="sr">{LABEL[s]}</span>}
                  </li>
                );
              })}
              {tasks.filter((t) => t.title === m.project).map(row)}
              {m.project && !tasks.some((t) => t.title === m.project) && <li className="planned"><div><h3>Project: {m.project}</h3></div><span className="sr">Coming soon</span></li>}
            </ol>
          </section>
        ))}
        {tasks.some((t) => t.kind === "challenge") && (
          <section>
            <div className="about"><h2>Logic challenges</h2><p>Harder tasks that nobody explains first. Each one opens when you know everything it needs. After you solve it, you see how others think about it.</p></div>
            <ol>{tasks.filter((t) => t.kind === "challenge").map(row)}</ol>
          </section>
        )}
        {!course && (
          <section>
            <div className="about"><h2>The plan</h2><p>These lessons are not written yet. This is what you will learn, in this order.</p>{(language !== "c" || level !== "beginner") && <Link className="btn" href="/learn/c/beginner">See C Beginner, which is ready</Link>}</div>
            <ol>{plan.topics.map((t) => <li key={t} className="planned"><div><h3>{t}</h3></div></li>)}</ol>
          </section>
        )}
      </div>
    </main>
  );
}
