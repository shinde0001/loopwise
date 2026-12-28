import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Show } from "@/components/home/Show";
import { Sign } from "@/components/Tiles";
import { currentUser } from "@/lib/auth";
import { getDemos } from "@/lib/content/demo";
import { getCourse, getLanguages } from "@/lib/content/load";
import { LEVEL_NAMES, levelsOf } from "@/lib/content/schema";
import { courseStates } from "@/lib/mastery/progress";

type Props = { params: Promise<{ language: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { language } = await params;
  return { title: `Learn ${getLanguages().find((l) => l.id === language)?.name ?? "programming"}` };
}

export default async function LanguagePage({ params }: Props) {
  const { language } = await params;
  const l = getLanguages().find((x) => x.id === language);
  if (!l) notFound();
  const user = await currentUser();
  return (
    <main id="main">
      <section className="cover">
        <div className="wrap"><Link className="back" href="/">← All languages</Link></div>
        <Sign title={l.name} lines={[l.name]} big />
        <div className="wrap">
          <p className="big">{l.choose}</p><p>{l.born}</p>
          <ul className="uses" aria-label={`Where ${l.name} is used`}>{l.uses.map((u) => <li key={u}>{u}</li>)}</ul>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="lead"><h2>How deep do you want to go?</h2></div>
          <ol className={levelsOf(l).length > 4 ? "depth five" : "depth"}>
            {levelsOf(l).map((lv) => {
              const course = getCourse(l.id, lv);
              const states = course ? Object.values(courseStates(user?.id ?? null, l.id, lv, course)) : [];
              const ready = states.filter((s) => s !== "planned").length;
              const done = states.filter((s) => s === "done").length;
              return (
                <li key={lv} className={lv}>
                  <h3><Link href={`/learn/${l.id}/${lv}`}>{LEVEL_NAMES[lv]}</Link></h3>
                  <p>{l.levels[lv]!.say}</p>
                  <ul>{l.levels[lv]!.topics.map((t) => <li key={t}>{t}</li>)}</ul>
                  <p className="state">{course && !ready ? `${states.length} lessons planned` : course ? `${ready} of ${states.length} lessons ready${done ? `, ${done} complete` : ""}` : "Coming later. See the plan."}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <section className="band deep">
        <div className="wrap">
          <div className="lead"><h2>A first look at {l.name}</h2><p>A complete program that adds up a shopping bill. Read the sentence, then look at what changes in memory.</p></div>
          <Show demos={getDemos().filter((d) => d.language === l.id)} />
        </div>
      </section>
    </main>
  );
}
