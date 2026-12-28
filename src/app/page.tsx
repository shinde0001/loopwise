import Link from "next/link";
import { Mistakes } from "@/components/home/Mistakes";
import { Show } from "@/components/home/Show";
import { Wall, type Resume } from "@/components/home/Wall";
import { accountsOn, currentUser } from "@/lib/auth";
import { getDemos, getMistakes } from "@/lib/content/demo";
import { getCourse, getLanguages, readLesson, writtenLessons } from "@/lib/content/load";
import { LEVEL_NAMES, levelsOf, STEP_ABOUT, STEP_NAMES, STEPS } from "@/lib/content/schema";
import { searchItems } from "@/lib/content/search";
import { courseStates, latestLesson } from "@/lib/mastery/progress";
import { site } from "@/lib/site";

/** Where the student stopped, or the next lesson if that one is complete. */
function whereToContinue(userId: string): Resume | null {
  const last = latestLesson(userId);
  if (!last) return null;
  const [language, level, id] = last.lessonId.split("/");
  const lesson = readLesson(language, level, id);
  const course = getCourse(language, level);
  if (!lesson || !course) return null;
  const place = `${getLanguages().find((l) => l.id === language)!.name} ${LEVEL_NAMES[level as "beginner"]}`;
  if (!last.completedAt) {
    const at = Math.min(last.furthestStep, STEPS.length - 1);
    return {
      kind: "lesson", place, title: lesson.title, href: `/learn/${last.lessonId}`, action: "Continue the lesson",
      say: `You stopped at step ${at + 1} of ${STEPS.length}: ${STEP_NAMES[STEPS[at]]}.`, steps: { at, names: [...STEPS] },
    };
  }
  const states = courseStates(userId, language, level, course);
  const all = course.modules.flatMap((m) => m.lessons);
  const ready = (l: (typeof all)[number]) => states[l.id] === "open" || states[l.id] === "started";
  const after = all.slice(all.findIndex((l) => l.id === id) + 1).find(ready);
  const next = after ?? all.find(ready);
  return next
    ? { kind: "next", place, title: next.title, href: `/learn/${language}/${level}/${next.id}`, action: after ? "Start the next lesson" : "Open this lesson", say: `You completed "${lesson.title}". ${after ? "This one comes next." : "You have not done this one yet."}` }
    : { kind: "done", place, title: lesson.title, href: `/learn/${language}/${level}`, action: "See all lessons", say: "You have shown that you understand it. The next lesson is still being written." };
}

export default async function Home() {
  const user = await currentUser();
  const languages = getLanguages().map((l) => ({
    id: l.id, name: l.name, say: l.say,
    levels: levelsOf(l).map((lv) => {
      const ready = writtenLessons(l.id, lv).size;
      return { id: lv, name: LEVEL_NAMES[lv], ready: ready > 0, note: ready ? `${ready} ${ready === 1 ? "lesson" : "lessons"} ready` : "Coming later" };
    }),
  }));
  return (
    <main id="main" className="home">
      <Wall languages={languages} items={searchItems()} resume={user ? whereToContinue(user.id) : null} />

      <section className="band deep">
        <div className="wrap">
          <div className="lead"><h2>Watch a program think</h2><p>This one adds up a shopping bill. You need no experience: read the sentence, then look at what changes in memory. Every name keeps its colour.</p></div>
          <Show demos={getDemos()} />
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="lead"><h2>When it breaks, you learn why</h2><p>Compilers write their messages for experts. Here you get the line, the reason and the way out, in plain English.</p></div>
          <Mistakes items={getMistakes()} />
        </div>
      </section>

      <section className="band wash">
        <div className="wrap">
          <div className="lead"><h2>Ten steps from problem to proof</h2><p>Every lesson takes the same road. You move on when you can explain the idea, use it and repair it.</p></div>
          <ol className="road">{STEPS.map((s) => <li key={s}><h3>{STEP_NAMES[s]}</h3><p>{STEP_ABOUT[s]}</p></li>)}</ol>
          <Link className="btn" href="/learn/c/beginner/what-is-a-program">Open the first lesson</Link>
        </div>
      </section>

      <section className="band">
        <div className="wrap two">
          <div><h2>You have never written code</h2><p>Good. Nothing is taken for granted. Each new word is explained when it first appears, with something you already know: a bill, a queue, a bank counter.</p></div>
          <div><h2>You have a degree and want the job</h2><p>You go below the surface: what happens in memory, where the bugs hide, how companies use each idea. Lessons end with the questions that interviewers ask.</p></div>
        </div>
      </section>

      <footer className="foot"><div className="wrap"><p>{accountsOn() ? `${site.name}: ${site.tagline}` : `${site.name} runs on this computer. Your progress stays here.`}</p><p><Link href="/start">Help me choose a language</Link></p></div></footer>
    </main>
  );
}
