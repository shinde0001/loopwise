import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { CodeView } from "@/components/CodeView";
import { Inline } from "@/components/Inline";
import { TaskPlayer } from "@/components/lesson/TaskPlayer";
import { requireUser } from "@/lib/auth";
import { getCourse, lessonKey, readTask } from "@/lib/content/load";
import { publicExercise } from "@/lib/content/public";
import { courseStates, solvedItems, taskState } from "@/lib/mastery/progress";

type Props = { params: Promise<{ language: string; level: string; task: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await params;
  return { title: readTask(p.language, p.level, p.task)?.title };
}

export default async function TaskPage({ params }: Props) {
  const p = await params;
  const task = readTask(p.language, p.level, p.task);
  const course = getCourse(p.language, p.level);
  if (!task || !course) notFound();
  const user = await requireUser();
  const mapHref = `/learn/${p.language}/${p.level}`;
  const state = taskState(user.id, task, courseStates(user.id, p.language, p.level, course));
  if (state === "locked") redirect(`${mapHref}?closed=${task.id}`);

  const project = task.kind === "project";
  const d = task.debrief;
  return (
    <main id="main" className="wrap taskpage">
      <Link className="back" href={mapHref}>← {course.title}</Link>
      <h1>{task.title}</h1>
      <p className="small muted">{project ? `Project in ${task.stages.length} steps` : "Logic challenge"}, about {task.minutes} minutes</p>
      {task.context.map((c) => <p key={c} className="big"><Inline>{c}</Inline></p>)}
      {task.rules.length > 0 && <><h2>You can rely on this</h2><ul>{task.rules.map((r) => <li key={r}><Inline>{r}</Inline></li>)}</ul></>}
      {/* Only public parts reach the browser. Solutions and hidden tests stay here until everything is solved. */}
      <TaskPlayer project={project} mapHref={mapHref} title={task.title} courseTitle={course.title}
        refTo={{ language: task.language, level: task.level, lesson: task.id }}
        stages={task.stages.map((s) => publicExercise(s, task.starter))} initial={[...solvedItems(user.id, lessonKey(task))]} />
      {state === "done" && (
        <section className="debrief" aria-label="Debrief">
          <h2>{project ? "Look back at your program" : "How to think about it"}</h2>
          <p><Inline>{d.idea}</Inline></p>
          <details className="fold"><summary>{project ? "Our complete program" : "Our solution"}</summary><CodeView code={task.stages[task.stages.length - 1].solution} language={task.language} /></details>
          <h3>What it costs</h3><p><Inline>{d.cost}</Inline></p>
          <h3>Other ways</h3><ul>{d.other.map((o) => <li key={o.title}><b>{o.title}.</b> <Inline>{o.text}</Inline></li>)}</ul>
          <h3>Where many people go wrong</h3><ul>{d.mistakes.map((m) => <li key={m}><Inline>{m}</Inline></li>)}</ul>
          <h3>Next time you see something like this</h3><p><Inline>{d.spot}</Inline></p>
          <Link className="btn main" href={mapHref}>Back to the course map</Link>
        </section>
      )}
    </main>
  );
}
