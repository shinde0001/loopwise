import Link from "next/link";
import { accountsOn, currentUser } from "@/lib/auth";
import { getCourse, readLesson } from "@/lib/content/load";
import { latestLesson } from "@/lib/mastery/progress";

const LANGUAGES = [
  { id: "c", name: "C", say: "See how a computer really works, down to the memory." },
  { id: "cpp", name: "C++", say: "Build large, fast programs such as games and engines." },
  { id: "python", name: "Python", say: "Solve everyday problems, data and the web in few lines." },
];
const RHYTHM = [
  ["A problem first", "Every lesson opens with something broken at a lighthouse. You learn the idea because you need it."],
  ["See inside", "Step through real programs and watch each variable change, one line at a time."],
  ["Guess, then run", "Predict what code does before you press Run. That is how programmers train their thinking."],
  ["Show it", "You move on when you can explain it, use it and fix it. Not when you press Next."],
];

export default async function Home() {
  const user = await currentUser();
  const last = user ? latestLesson(user.id) : undefined;
  const [language, level, id] = last?.lessonId.split("/") ?? [];
  const lesson = last ? readLesson(language, level, id) : null;
  return (
    <main id="main">
      <section className="hero">
        <div className="wrap">
          <div className="copy">
            <h1>{user && (accountsOn() || lesson) ? `${lesson ? "Welcome back" : "Welcome"}${accountsOn() ? `, ${user.name}` : ""}` : "Don't just write code. Understand it."}</h1>
            <p>{lesson ? `${last!.completedAt ? "You finished" : "You were in the middle of"} "${lesson.title}".` : "Start from zero. Learn what each idea is, why it exists and what the computer does with it, then use it to solve real problems."}</p>
            <div className="row">
              {lesson && !last!.completedAt ? <Link className="btn main" href={`/learn/${last!.lessonId}`}>Continue the lesson</Link>
                : <Link className="btn main" href={user ? "/learn/c/beginner" : "/login"}>{user ? "Open the course" : "Start learning"}</Link>}
            </div>
          </div>
          <svg viewBox="0 0 500 360" aria-hidden>
            <path className="beam" d="M250 112 0 20v150z" fill="#f2a71b" opacity=".4" /><path className="beam" d="M250 112 500 40v120z" fill="#f2a71b" opacity=".4" />
            <path d="M224 140h52l20 190h-92z" fill="#e9f2f0" /><path d="M219 190h62l5 46h-72zM209 283h82l5 47h-92z" fill="#1f6f78" />
            <path d="M228 92h44v42h-44z" fill="#f2a71b" /><path d="M218 134h64v9h-64zM222 92l28-26 28 26z" fill="#e9f2f0" />
            <path d="M60 360q40-36 110-38t150 0q90 4 130 38z" fill="#0a171b" />
          </svg>
        </div>
      </section>
      <section className="wrap section">
        <h2>Courses</h2>
        <div className="courses">
          {LANGUAGES.map((l) => (
            <div key={l.id} className="course">
              <div><h3>{l.name}</h3><p className="muted" style={{ margin: "0.3rem 0 0" }}>{l.say}</p></div>
              <ul>
                {["beginner", "intermediate", "advanced"].map((lv) => (
                  <li key={lv}><span style={{ textTransform: "capitalize" }}>{lv}</span>{getCourse(l.id, lv) ? <Link href={`/learn/${l.id}/${lv}`}>Open</Link> : <span className="small muted">Coming later</span>}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
      <section className="wrap section" style={{ borderTop: "1px solid var(--line)" }}>
        <h2>How a lesson works</h2>
        <div className="cycle">{RHYTHM.map(([t, p]) => <div key={t}><h3>{t}</h3><p>{p}</p></div>)}</div>
      </section>
    </main>
  );
}
