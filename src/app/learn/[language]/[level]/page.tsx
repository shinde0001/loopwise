import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { currentUser } from "@/lib/auth";
import { getCourse } from "@/lib/content/load";
import { courseStates, type LessonState } from "@/lib/mastery/progress";

type Props = { params: Promise<{ language: string; level: string }> };
const LABEL: Record<LessonState, string> = { done: "Complete", started: "Continue", open: "Ready", locked: "Finish the lesson before it first", planned: "" };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { language, level } = await params;
  return { title: getCourse(language, level)?.title };
}

export default async function CourseMap({ params }: Props) {
  const { language, level } = await params;
  const course = getCourse(language, level);
  if (!course) notFound();
  const user = await currentUser();
  const states = courseStates(user?.id ?? null, language, level, course);
  const all = Object.values(states);
  return (
    <main id="main" className="wrap">
      <header className="map-head"><h1>{course.title}</h1><p>{course.intro}</p><p className="small muted">{all.filter((s) => s === "done").length} of {all.length} lessons complete. Lessons in grey are still being written.</p></header>
      {course.modules.map((m) => (
        <section key={m.title} className="module">
          <div><p className="system">{m.system}</p><h2>{m.title}</h2></div>
          <ol className="stairs">
            {m.lessons.map((l) => {
              const s = states[l.id];
              const go = s !== "planned" && s !== "locked";
              return <li key={l.id} className={s}>{go ? <Link href={`/learn/${language}/${level}/${l.id}`}>{l.title}</Link> : <span>{l.title}</span>}<span className="small muted">{LABEL[s]}</span></li>;
            })}
            {m.project && <li className="project planned"><span>Project: {m.project}</span></li>}
          </ol>
        </section>
      ))}
    </main>
  );
}
