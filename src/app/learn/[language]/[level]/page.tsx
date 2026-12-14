import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Sign } from "@/components/Tiles";
import { currentUser } from "@/lib/auth";
import { getCourse, getLanguages, readLesson } from "@/lib/content/load";
import { LEVEL_NAMES, LEVELS } from "@/lib/content/schema";
import { courseStates, type LessonState } from "@/lib/mastery/progress";

type Props = { params: Promise<{ language: string; level: string }> };
const LABEL: Record<LessonState, string> = { done: "Complete", started: "Continue", open: "Ready", locked: "Complete the lesson before it", planned: "Coming soon" };

function find(language: string, level: string) {
  const l = getLanguages().find((x) => x.id === language);
  const lv = LEVELS.find((x) => x === level);
  return l && lv ? { l, levelName: LEVEL_NAMES[lv], name: `${l.name} ${LEVEL_NAMES[lv]}`, plan: l.levels[lv] } : null;
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { language, level } = await params;
  return { title: find(language, level)?.name };
}

export default async function LevelPage({ params }: Props) {
  const { language, level } = await params;
  const page = find(language, level);
  if (!page) notFound();
  const { l, levelName, name, plan } = page;
  const course = getCourse(language, level);
  const user = await currentUser();
  const states = course ? courseStates(user?.id ?? null, language, level, course) : {};
  const lessons = course?.modules.flatMap((m) => m.lessons) ?? [];
  const current = lessons.find((x) => states[x.id] === "started" || states[x.id] === "open");
  const done = Object.values(states).filter((s) => s === "done").length;

  return (
    <main id="main">
      <section className="cover">
        <div className="wrap"><Link className="back" href={`/learn/${language}`}>← {l.name}</Link></div>
        <Sign title={name} lines={[l.name, levelName]} />
        <div className="wrap">
          <p className="big">{course?.intro ?? plan.say}</p>
          {course && <p>{done} of {lessons.length} lessons complete. {Object.values(states).filter((s) => s !== "planned").length} ready to study now, the others are being written.</p>}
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
              {m.project && <li className="planned"><div><h3>Project: {m.project}</h3></div><span className="sr">Coming soon</span></li>}
            </ol>
          </section>
        ))}
        {!course && (
          <section>
            <div className="about"><h2>The plan</h2><p>These lessons are not written yet. This is what you will learn, in this order.</p>{(language !== "c" || level !== "beginner") && <Link className="btn" href="/learn/c/beginner">See C Beginner, which has started</Link>}</div>
            <ol>{plan.topics.map((t) => <li key={t} className="planned"><div><h3>{t}</h3></div></li>)}</ol>
          </section>
        )}
      </div>
    </main>
  );
}
