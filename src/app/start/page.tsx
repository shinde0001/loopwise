import type { Metadata } from "next";
import Link from "next/link";
import { StartFinder } from "@/components/StartFinder";
import { getLanguages, writtenLessons } from "@/lib/content/load";
import { LEVELS } from "@/lib/content/schema";

export const metadata: Metadata = { title: "Where to start" };
export default function Start() {
  const ready = getLanguages().flatMap((l) => LEVELS.filter((lv) => writtenLessons(l.id, lv).size > 0).map((lv) => `${l.id}/${lv}`));
  return <main id="main" className="wrap catalog" style={{ maxWidth: "44rem" }}><Link className="back" href="/">← Home</Link><h1 style={{ margin: "0.8rem 0 2rem" }}>Find your first lesson</h1><StartFinder ready={ready} /></main>;
}
