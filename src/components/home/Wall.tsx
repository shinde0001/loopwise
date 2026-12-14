"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { search, type SearchItem } from "@/lib/content/search-match";
import { TileRow } from "../Tiles";

export interface LanguageRow {
  id: string; name: string; say: string;
  levels: { id: string; name: string; note: string; ready: boolean }[];
}
export interface Resume {
  kind: "lesson" | "next" | "done";
  title: string; place: string; href: string; say: string; action: string;
  /** Steps reached out of all steps, only for a lesson in progress. */
  steps?: { at: number; names: string[] };
}

/** The same sentence, broken for a wide wall and for a phone. */
const WORDS = {
  first: { say: "What do you want to learn today?", wide: ["WHAT DO YOU", "WANT TO LEARN", "TODAY?"], narrow: ["WHAT DO", "YOU WANT", "TO LEARN", "TODAY?"] },
  lesson: { say: "Welcome back. Shall we continue?", wide: ["WELCOME BACK.", "SHALL WE", "CONTINUE?"], narrow: ["WELCOME", "BACK.", "SHALL WE", "CONTINUE?"] },
  next: { say: "Well done. Ready for the next one?", wide: ["WELL DONE.", "READY FOR", "THE NEXT ONE?"], narrow: ["WELL DONE", "READY FOR", "THE NEXT", "ONE?"] },
  done: { say: "Well done. This lesson is complete.", wide: ["WELL DONE.", "THIS LESSON", "IS COMPLETE."], narrow: ["WELL DONE", "LESSON", "COMPLETE"] },
};
// More columns than fit, so the wall runs off both edges of any screen.
const SIZE = { wide: { cols: 24, from: 5, room: 13 }, narrow: { cols: 23, from: 7, room: 9 } };

/** On a first visit the wall writes a few examples by itself, and then waits. */
const EXAMPLES = ["LOOPS", "PYTHON", "ARRAYS"];

/** The last letters while typing, or as many whole words of a title as there is room for. */
function cut(text: string, room: number, typing: boolean) {
  if (typing || text.length <= room) return text.slice(-room);
  const end = text.lastIndexOf(" ", room);
  return text.slice(0, end > 0 ? end : room).replace(/[,.:]$/, "");
}

export function Wall({ languages, items, resume }: { languages: LanguageRow[]; items: SearchItem[]; resume: Resume | null }) {
  const [text, setText] = useState("");
  const [pointed, setPointed] = useState("");
  const [focused, setFocused] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const found = useMemo(() => search(items, text), [items, text]);
  const words = WORDS[resume?.kind ?? "first"];
  const typing = text.trim().length > 0;
  const offered = resume && resume.kind !== "done" ? resume.title : "";
  const [example, setExample] = useState(-1);
  const ghost = resume ? "" : EXAMPLES[example] ?? "";
  const answer = (text || pointed || (focused ? "" : offered || ghost)).toUpperCase();
  const tone = text || pointed ? "typed" : ghost && !focused ? "ghost" : "offered";
  useEffect(() => {
    if (resume || focused || example >= EXAMPLES.length || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setExample(example + 1), example < 0 ? 1900 : 1550);
    return () => clearTimeout(t);
  }, [resume, focused, example]);

  // The wall is waiting for input, so typing anywhere on the page reaches it.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (document.activeElement !== document.body || e.ctrlKey || e.metaKey || e.altKey || !/^[a-z0-9+]$/i.test(e.key)) return;
      input.current?.focus();
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, []);

  const go = () => {
    if (found[0]) router.push(found[0].href);
    else if (!typing && resume) router.push(resume.href);
  };

  return (
    <>
      <section className="wall">
        <h1 className="sr">{words.say}</h1>
        {(["wide", "narrow"] as const).map((size) => (
          <div key={size} className={`tiles ${size}`} aria-hidden>{words[size].map((t, i) => <TileRow key={t} text={t} row={i} cols={SIZE[size].cols} from={SIZE[size].from} />)}</div>
        ))}
        <form className="answer" role="search" onSubmit={(e) => { e.preventDefault(); go(); }}>
          {(["wide", "narrow"] as const).map((size) => (
            <div key={size} className={`tiles ${size}`} aria-hidden><TileRow text={cut(answer, SIZE[size].room, typing)} row={words[size].length} cols={SIZE[size].cols} from={SIZE[size].from} tone={tone} cursor wave={!typing} /></div>
          ))}
          <input ref={input} type="text" aria-label="Type what you want to learn" autoComplete="off" autoCapitalize="off" spellCheck={false} maxLength={30} value={text}
            onChange={(e) => setText(e.target.value)} onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
            onKeyDown={(e) => { if (e.key === "Escape") { setText(""); input.current?.blur(); } }} />
        </form>
        <div className="under">
          <p>{resume ? "Type something else to learn, or choose a language below." : "Type a topic, such as loops or Python. Or choose a language below."}</p>
          <p className="aside">Each tile is one place in memory. To a computer, W is the number 87.</p>
        </div>
        <p className="sr" role="status">{typing ? `${found.length} results` : ""}</p>
      </section>

      {typing && (
        <ul className="found">
          {found.map((f) => <li key={f.href + f.title}><Link href={f.href}><b>{f.title}</b><span>{f.where}{f.ready ? "" : ", not written yet"}</span></Link></li>)}
          {!found.length && <li className="nothing">Nothing found for "{text.trim()}". Try one word, such as arrays.</li>}
        </ul>
      )}

      {resume && !typing && (
        <section className="resume" aria-label="Continue">
          <div>
            <h2>{resume.title}</h2>
            <p>{resume.place}. {resume.say}</p>
            {resume.steps && <ol className="track" aria-hidden>{resume.steps.names.map((n, i) => <li key={n} className={i < resume.steps!.at ? "past" : i === resume.steps!.at ? "now" : ""} />)}</ol>}
          </div>
          <Link className="btn main" href={resume.href}>{resume.action}</Link>
        </section>
      )}

      <section className="langs" aria-label="Languages">
        {languages.map((l) => (
          <div key={l.id} className="lang" onPointerEnter={(e) => e.pointerType === "mouse" && setPointed(l.name)} onPointerLeave={() => setPointed("")}>
            <h2><Link href={`/learn/${l.id}`}>{l.name}</Link></h2>
            <p>{l.say}</p>
            <ul>{l.levels.map((v) => <li key={v.id}><Link href={`/learn/${l.id}/${v.id}`}><b>{v.name}</b><span>{v.note}</span></Link></li>)}</ul>
          </div>
        ))}
        <div className="lang unsure"><p><b>Not sure which one?</b> Answer two questions and get a starting point.</p><Link className="btn" href="/start">Help me choose</Link></div>
      </section>
    </>
  );
}
