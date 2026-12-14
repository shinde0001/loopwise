import Link from "next/link";
import { LanguageArt, PlayArt, SignpostArt } from "@/components/Art";
import { LearnSearch } from "@/components/LearnSearch";
import { accountsOn, currentUser } from "@/lib/auth";
import { getCourse, getLanguages, readLesson, writtenLessons } from "@/lib/content/load";
import { STEP_NAMES, STEPS } from "@/lib/content/schema";
import { searchItems } from "@/lib/content/search";
import { courseStates, latestLesson } from "@/lib/mastery/progress";

const RHYTHM = [
  ["A problem first", "Every lesson opens with something broken at a lighthouse. You learn the idea because you need it."],
  ["See inside", "Step through real programs and watch each variable change, one line at a time."],
  ["Guess, then run", "Predict what code does before you press Run. That is how programmers train their thinking."],
  ["Show it", "You move on when you can explain it, use it and fix it. Not when you press Next."],
];

/** Where the student stopped, or the next lesson if that one is complete. */
function whereToContinue(userId: string) {
  const last = latestLesson(userId);
  if (!last) return null;
  const [language, level, id] = last.lessonId.split("/");
  const lesson = readLesson(language, level, id);
  const course = getCourse(language, level);
  if (!lesson || !course) return null;
  const place = `${getLanguages().find((l) => l.id === language)!.name} ${level[0].toUpperCase()}${level.slice(1)}`;
  if (!last.completedAt) {
    const at = Math.min(last.furthestStep, STEPS.length - 1);
    return { kind: "lesson" as const, language, place, title: lesson.title, href: `/learn/${last.lessonId}`, at, say: `You stopped at step ${at + 1} of ${STEPS.length}: ${STEP_NAMES[STEPS[at]]}.` };
  }
  const states = courseStates(userId, language, level, course);
  const next = course.modules.flatMap((m) => m.lessons).find((l) => writtenLessons(language, level).has(l.id) && (states[l.id] === "open" || states[l.id] === "started"));
  return next
    ? { kind: "next" as const, language, place, title: next.title, href: `/learn/${language}/${level}/${next.id}`, at: null, say: `You completed "${lesson.title}". This one comes next.` }
    : { kind: "done" as const, language, place, title: lesson.title, href: `/learn/${language}/${level}`, at: null, say: "Complete. The next lesson is still being written." };
}

export default async function Home() {
  const user = await currentUser();
  const go = user ? whereToContinue(user.id) : null;
  const name = user && accountsOn() ? `, ${user.name}` : "";
  const cards = [
    { href: "/start", tint: "sand", art: <SignpostArt />, title: "Not sure where to start?", say: "Answer two questions" },
    ...getLanguages().map((l) => ({ href: `/learn/${l.id}`, tint: l.id, art: <LanguageArt id={l.id} />, title: `Work with ${l.name}`, say: l.say })),
    { href: "/playground", tint: "sky", art: <PlayArt />, title: "Playground", say: "Write and run any code you like" },
  ];
  return (
    <main id="main">
      <section className="welcome">
        <div className="wrap">
          {go ? (
            <>
              <h1>{go.kind === "done" ? `Well done${name}` : `Welcome back${name}. Shall we continue?`}</h1>
              <div className="card big resume">
                <div className={`pic tint-${go.language}`}><LanguageArt id={go.language as "c"} /></div>
                <div className="text">
                  <p className="meta">{go.place}</p><h2>{go.title}</h2><p>{go.say}</p>
                  {go.at !== null && <div className="steps" aria-hidden>{STEPS.map((s, i) => <i key={s} className={i <= go.at ? "on" : ""} />)}</div>}
                  <Link className="btn main" href={go.href}>{go.kind === "lesson" ? "Continue the lesson" : go.kind === "next" ? "Start the next lesson" : "See all lessons"}{"\u00a0"}→</Link>
                </div>
              </div>
              <h2 className="ask-new">Or learn something new today</h2>
            </>
          ) : (
            <><h1>What do you want to learn today?</h1><p className="lead">Programming from zero, one clear step at a time.</p></>
          )}
          <LearnSearch items={searchItems()} />
          <ul className="fan">{cards.map((c) => <li key={c.href}><div className={`pic tint-${c.tint}`}>{c.art}</div><div className="text"><h3><Link href={c.href}>{c.title}</Link></h3><p>{c.say}</p></div></li>)}</ul>
        </div>
      </section>
      <section className="wrap section">
        <h2>How a lesson works</h2>
        <div className="cycle">{RHYTHM.map(([t, p]) => <div key={t}><h3>{t}</h3><p>{p}</p></div>)}</div>
      </section>
    </main>
  );
}
