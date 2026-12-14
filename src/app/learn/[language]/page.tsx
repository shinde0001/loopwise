import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LanguageArt, LevelArt } from "@/components/Art";
import { currentUser } from "@/lib/auth";
import { getCourse, getLanguages } from "@/lib/content/load";
import { LEVELS } from "@/lib/content/schema";
import { courseStates } from "@/lib/mastery/progress";

type Props = { params: Promise<{ language: string }> };
const NAMES = { beginner: "Beginner", intermediate: "Intermediate", advanced: "Advanced" };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { language } = await params;
  return { title: `Work with ${getLanguages().find((l) => l.id === language)?.name ?? "code"}` };
}

export default async function LanguagePage({ params }: Props) {
  const { language } = await params;
  const l = getLanguages().find((x) => x.id === language);
  if (!l) notFound();
  const user = await currentUser();
  return (
    <main id="main" className="wrap catalog">
      <Link className="back" href="/#courses">← All languages</Link>
      <header className="intro">
        <div className={`tile tint-${l.id}`}><LanguageArt id={l.id} /></div>
        <div><h1>Work with {l.name}</h1><p>{l.say}</p>
          <Link className="btn main" href={`/learn/${l.id}/beginner`}>{getCourse(l.id, "beginner") ? "Start with Beginner" : "See the Beginner topics"} →</Link></div>
      </header>
      <section>
        <h2>Choose your level</h2>
        <ul className="cards">
          {LEVELS.map((lv, i) => {
            const course = getCourse(l.id, lv);
            const states = course ? Object.values(courseStates(user?.id ?? null, l.id, lv, course)) : [];
            const ready = states.filter((s) => s !== "planned").length;
            const done = states.filter((s) => s === "done").length;
            return (
              <li key={lv} className="card big">
                <div className={`pic tint-${l.id}`}><LevelArt height={(i + 1) as 1 | 2 | 3} /></div>
                <div className="text">
                  <h3><Link href={`/learn/${l.id}/${lv}`}>{NAMES[lv]}</Link></h3>
                  <p>{l.levels[lv].say}</p>
                  <p className="meta">{course ? `${states.length} lessons · ${ready} ready now${done ? ` · ${done} complete` : ""}` : `${l.levels[lv].topics.length} topics · Coming later`}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </section>
    </main>
  );
}
