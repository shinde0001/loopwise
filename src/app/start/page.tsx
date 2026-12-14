import type { Metadata } from "next";
import Link from "next/link";
import { StartFinder } from "@/components/StartFinder";
import { Sign } from "@/components/Tiles";
import { getLanguages, writtenLessons } from "@/lib/content/load";
import { LEVELS } from "@/lib/content/schema";

export const metadata: Metadata = { title: "Where to start" };
export default function Start() {
  const ready = getLanguages().flatMap((l) => LEVELS.filter((lv) => writtenLessons(l.id, lv).size > 0).map((lv) => `${l.id}/${lv}`));
  return (
    <main id="main">
      <section className="cover">
        <div className="wrap"><Link className="back" href="/">← Home</Link></div>
        <Sign title="Where should you start?" lines={["Where should", "you start?"]} />
        <div className="wrap"><p className="big">Two questions, and you have a starting point.</p></div>
      </section>
      <div className="wrap finder-page"><StartFinder ready={ready} /></div>
    </main>
  );
}
