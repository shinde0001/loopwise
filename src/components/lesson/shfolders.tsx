"use client";
import { useState } from "react";
import { count, Goals } from "./start";

/* Interactive parts for the Bash module "Files and folders". The rules are exported, so they can be tested. */

export const HOME_SH = "/home/student";
const BOOKS = ["history.txt", "novels.txt", "science.txt"];
const LOGS = ["access.log", "backup.log", "door.log"];
const OLD = ["my notes.tmp", "notes.tmp", "report-2023.txt", "report-2024.txt"];
const PHOTOS = ["entrance.png", "room-1.jpg", "room-2.jpg", "room-3.jpg", "room-4.jpg"];
/** The folders of the practice computer that the labs know, with their names in the order of ls. */
export const FOLDERS_SH: Record<string, string[]> = {
  "/": ["home"],
  "/home": ["student"],
  [HOME_SH]: [".settings", "books", "loans.csv", "logs", "members.txt", "old", "photos", "todo.txt", "welcome.txt"],
  [`${HOME_SH}/books`]: BOOKS,
  [`${HOME_SH}/logs`]: LOGS,
  [`${HOME_SH}/old`]: OLD,
  [`${HOME_SH}/photos`]: PHOTOS,
};
const join = (dir: string, name: string) => (dir === "/" ? `/${name}` : `${dir}/${name}`);
const isFolder = (path: string) => path in FOLDERS_SH;
const shown = (dir: string) => FOLDERS_SH[dir].filter((n) => !n.startsWith("."));

/* ---------- ls: build a command and see what it prints ---------- */
export const LS_WORDS = ["books", "logs", "old", "photos", "todo.txt", "Books"] as const;
/** What `ls` prints in the home folder for these words. */
export function lsSh(words: readonly string[], mark: boolean) {
  const list = (dir: string) => shown(dir).map((n) => (mark && isFolder(join(dir, n)) ? `${n}/` : n));
  if (!words.length) return list(HOME_SH).join("\n");
  const sorted = [...words].sort();
  const kind = (w: string) => (isFolder(join(HOME_SH, w)) ? "folder" : FOLDERS_SH[HOME_SH].includes(w) ? "file" : "none");
  const errors = sorted.filter((w) => kind(w) === "none").map((w) => `ls: cannot access '${w}': No such file or directory`);
  const files = sorted.filter((w) => kind(w) === "file");
  const folders = sorted.filter((w) => kind(w) === "folder").map((w) => [...(words.length > 1 ? [`${w}:`] : []), ...list(join(HOME_SH, w))].join("\n"));
  const blocks = [...(files.length ? [files.join("\n")] : []), ...folders];
  return [...errors, ...(blocks.length ? [blocks.join("\n\n")] : [])].join("\n");
}
const LS_GOALS = [["books", "See the names of the books."], ["mark", "See at a glance which names in the home folder are folders."], ["two", "Look into two folders with one command."], ["file", "Ask ls about one file."], ["error", "Make ls complain."]] as const;

export function LsLabSh() {
  const [words, setWords] = useState<string[]>([]);
  const [mark, setMark] = useState(false);
  const [won, setWon] = useState(new Set<string>());
  const change = (w: string[], m: boolean) => {
    setWords(w); setMark(m);
    const folders = w.filter((x) => isFolder(join(HOME_SH, x))).length;
    const goals = [w.length === 1 && w[0] === "books" && "books", m && !w.length && "mark", folders === 2 && w.length === 2 && "two", w.length === 1 && w[0] === "todo.txt" && "file", w.includes("Books") && "error"].filter((x): x is string => !!x);
    setWon((old) => new Set([...old, ...goals]));
  };
  const command = ["ls", ...(mark ? ["-F"] : []), ...words].join(" ");
  return (
    <section className="box turn lab" aria-label="Build an ls command">
      <div className="head"><span>Build an ls command</span>{count(won, LS_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">You are in your home folder. Press words to add them to the command, or to take them away again.</p>
        <div className="row" role="group" aria-label="Option"><button type="button" className="btn mono" aria-pressed={mark} onClick={() => change(words, !mark)}>-F</button></div>
        <div className="row shf-gap" role="group" aria-label="Arguments">{LS_WORDS.map((w) => <button key={w} type="button" className="btn mono" aria-pressed={words.includes(w)} onClick={() => change(words.includes(w) ? words.filter((x) => x !== w) : [...words, w], mark)}>{w}</button>)}</div>
        <pre tabIndex={0} className="out shf-gap" aria-live="polite">{`$ ${command}\n${lsSh(words, mark)}`}</pre>
        <Goals items={LS_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- cd: walk through the tree ---------- */
export interface PlaceSh { at: string; before: string | null }
/** Carries out `cd word` (an empty word means plain `cd`). Returns the new place, or the message of Bash. */
export function cdSh(from: PlaceSh, word: string): PlaceSh & { error?: string } {
  const fail = (why: string) => ({ ...from, error: `cd: ${word}: ${why}` });
  if (word === "-") return from.before === null ? { ...from, error: "cd: OLDPWD not set" } : { at: from.before, before: from.at };
  const path = word === "" || word === "~" ? HOME_SH : word.startsWith("~/") ? HOME_SH + word.slice(1) : word;
  let at = path.startsWith("/") ? "/" : from.at;
  for (const part of path.split("/")) {
    if (!isFolder(at)) return fail("Not a directory");
    if (part === "" || part === ".") continue;
    if (part === "..") { at = at.slice(0, at.lastIndexOf("/")) || "/"; continue; }
    if (!FOLDERS_SH[at].includes(part)) return fail("No such file or directory");
    at = join(at, part);
  }
  if (!isFolder(at)) return fail("Not a directory");
  return { at, before: from.at };
}
const WALK_GOALS = [["root", "Reach the top of the tree, /"], ["side", "Go from logs to books with one cd."], ["full", "Reach photos with a path that begins with /"], ["back", "Use cd - to jump back."], ["file", "Try to walk into a file."]] as const;
const START: PlaceSh = { at: HOME_SH, before: null };

export function WalkLabSh() {
  const [place, setPlace] = useState<PlaceSh>(START);
  const [word, setWord] = useState("");
  const [say, setSay] = useState("You are at home. Type the part after cd, or press one of the examples.");
  const [won, setWon] = useState(new Set<string>());
  const go = (w: string) => {
    const r = cdSh(place, w);
    const line = `cd${w ? ` ${w}` : ""}`;
    const goals: string[] = [];
    if (r.error) {
      if (r.error.endsWith("Not a directory")) goals.push("file");
      setSay(`${line} failed: ${r.error}. You are still in ${place.at}.`);
    } else {
      if (r.at === "/") goals.push("root");
      if (place.at === `${HOME_SH}/logs` && r.at === `${HOME_SH}/books`) goals.push("side");
      if (w.startsWith("/") && r.at === `${HOME_SH}/photos`) goals.push("full");
      if (w === "-") goals.push("back");
      setPlace({ at: r.at, before: r.before });
      setSay(`${line} took you to ${r.at}.`);
    }
    setWon((old) => new Set([...old, ...goals]));
    setWord("");
  };
  return (
    <section className="box turn lab" aria-label="Walk the tree">
      <div className="head"><span>Walk the tree</span>{count(won, WALK_GOALS)}</div>
      <div className="pad">
        <p className="mono shf-where">pwd: <b>{place.at}</b></p>
        <ul className="shf-names" aria-label="Names in this folder">{shown(place.at).map((n) => <li key={n} className={isFolder(join(place.at, n)) ? "folder" : ""}>{n}{isFolder(join(place.at, n)) ? "/" : ""}</li>)}</ul>
        <form className="row" onSubmit={(e) => { e.preventDefault(); go(word.trim()); }}>
          <label className="mono">cd <input className="mono long" value={word} onChange={(e) => setWord(e.target.value)} autoCapitalize="off" autoCorrect="off" spellCheck={false} aria-label="Where to go" /></label>
          <button type="submit" className="btn main">Go</button>
        </form>
        <div className="row shf-gap" role="group" aria-label="Examples">{["..", "-", "~", "logs", "books", "/"].map((w) => <button key={w} type="button" className="btn mono" onClick={() => go(w)}>cd {w}</button>)}</div>
        <p className="lab-says" aria-live="polite">{say}</p>
        <p className="small muted">This small map holds only the folders of the lesson. A real computer has many more under /.</p>
        <Goals items={WALK_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- ls -l: what each part of a long line means ---------- */
export const PARTS_SH = [
  ["type", "Type", "The first sign. d means a folder (directory), - means an ordinary file."],
  ["rights", "Permissions", "Nine signs that say who may read, change or run it. You will read them in the module about scripts for others."],
  ["links", "Links", "A count of names that lead to this same thing. For an ordinary file it is usually 1. You can ignore it for now."],
  ["owner", "Owner", "The user to whom it belongs."],
  ["group", "Group", "A group of users that can get rights of its own."],
  ["size", "Size", "The size of a file in bytes. One plain English letter takes one byte. For a folder, this is not the size of what is inside."],
  ["date", "Last change", "When the content was last changed. It is not the day on which the file was made."],
  ["name", "Name", "The name. It can have spaces in it, and it is everything up to the end of the line."],
] as const;
export type PartSh = (typeof PARTS_SH)[number][0];
/** Splits one line of `ls -l` into its parts. */
export function partsSh(line: string): Record<PartSh, string> | null {
  const m = line.match(/^([-dlbcps])([-rwxsStT]{9})[.+]?\s+(\d+)\s+(\S+)\s+(\S+)\s+(\d+(?:\.\d+)?[KMG]?)\s+(\w{3}\s+\d+\s+(?:\d\d:\d\d|\d{4}))\s(.+)$/);
  return m && { type: m[1], rights: m[2], links: m[3], owner: m[4], group: m[5], size: m[6], date: m[7], name: m[8] };
}
export const LINES_SH = [
  "-rw-rw-r-- 1 ines staff  358 Mar  3 09:15 loans.csv",
  "drwxrwxr-x 2 ines staff 4096 Feb 27 16:40 books",
  "-rw-r----- 1 bo   desk    90 Mar  4 08:02 todo.txt",
  "-rw-rw-r-- 1 bo   desk     8 Jan 12  2024 my notes.tmp",
];
export const HUNT_SH: { ask: string; line: number; part: PartSh }[] = [
  { ask: "In the line of loans.csv, press the part that says how big the file is.", line: 0, part: "size" },
  { ask: "Press the one sign that shows that books is a folder.", line: 1, part: "type" },
  { ask: "Who does todo.txt belong to? Press it.", line: 2, part: "owner" },
  { ask: "In the line of my notes.tmp, press the name.", line: 3, part: "name" },
  { ask: "When was loans.csv last changed? Press it.", line: 0, part: "date" },
];

export function LongLineSh() {
  const [picked, setPicked] = useState<{ line: number; part: PartSh } | null>(null);
  const [won, setWon] = useState(new Set<string>());
  const next = HUNT_SH.findIndex((_, i) => !won.has(String(i)));
  const goals = HUNT_SH.map((h, i) => [String(i), h.ask] as const);
  const press = (line: number, part: PartSh) => {
    setPicked({ line, part });
    const hit = HUNT_SH[next];
    if (hit && hit.line === line && hit.part === part) setWon((w) => new Set(w).add(String(next)));
  };
  const about = picked && PARTS_SH.find((p) => p[0] === picked.part)!;
  return (
    <section className="box turn lab wide" aria-label="Read a long line">
      <div className="head"><span>Read a long line</span>{count(won, goals)}</div>
      <div className="pad">
        <p className="lead-in">Four lines as <code>ls -l</code> prints them on a computer of the library. Press any part to learn what it is.</p>
        <div className="shf-long">
          {LINES_SH.map((l, i) => {
            const p = partsSh(l)!;
            return (
              <div key={l} role="group" aria-label={`Line of ${p.name}`}>
                {PARTS_SH.map(([id, label]) => <button key={id} type="button" aria-label={`${label}: ${p[id]}`} aria-pressed={picked?.line === i && picked.part === id} className={id === "type" ? "tight" : ""} onClick={() => press(i, id)}>{p[id]}</button>)}
              </div>
            );
          })}
        </div>
        <p className="lab-says" aria-live="polite">{about ? <><b>{about[1]}:</b> {about[2]}</> : "Nothing pressed yet."}</p>
        <p aria-live="polite"><b>{next < 0 ? "You found all five." : HUNT_SH[next].ask}</b></p>
      </div>
    </section>
  );
}

/* ---------- Wildcards: which names does a pattern match? ---------- */
export const PLACES_SH = [["home", HOME_SH], ["photos", `${HOME_SH}/photos`], ["old", `${HOME_SH}/old`], ["books", `${HOME_SH}/books`]] as const;
/** The words that Bash makes of one pattern (without spaces or quotes) in a folder. */
export function globSh(pattern: string, dir: string): { words: string[]; matched: boolean } {
  let regex = "", special = false;
  for (let i = 0; i < pattern.length; i++) {
    const c = pattern[i];
    // A ] right after [ or [! is an ordinary sign of the list.
    const open = c === "[" ? pattern.slice(i + 1).match(/^([!^]?)(\]?[^\]]*)\]/) : null;
    if (c === "*") { regex += ".*"; special = true; }
    else if (c === "?") { regex += "."; special = true; }
    else if (open && open[2]) { regex += `[${open[1] ? "^" : ""}${open[2].replace(/[\\\]^[]/g, "\\$&")}]`; special = true; i += open[0].length; }
    else regex += c.replace(/[.*+?^${}()|[\]\\]/, "\\$&");
  }
  if (!special) return { words: [pattern], matched: false };
  let test: RegExp;
  try { test = new RegExp(`^${regex}$`); } catch { return { words: [pattern], matched: false }; }
  const names = [".", "..", ...FOLDERS_SH[dir]].filter((n) => (n.startsWith(".") ? pattern.startsWith(".") : true) && test.test(n));
  return names.length ? { words: names, matched: true } : { words: [pattern], matched: false };
}
const GLOB_GOALS = [["jpg", "In photos, catch the four .jpg files and nothing else."], ["two", "In photos, catch exactly room-2.jpg and room-3.jpg."], ["notes", "In old, catch both files of notes, and nothing else."], ["hidden", "In home, catch the hidden file."], ["none", "Write a pattern that matches nothing. What does echo get?"]] as const;

export function GlobLabSh() {
  const [place, setPlace] = useState(1);
  const [pattern, setPattern] = useState("*");
  const [won, setWon] = useState(new Set<string>());
  const bad = /[\s"'\\/$~;&|<>()`#{}]/.test(pattern);
  const [name, dir] = PLACES_SH[place];
  const r = bad || !pattern ? null : globSh(pattern, dir);
  const change = (p: number, text: string) => {
    setPlace(p); setPattern(text);
    if (!text || /[\s"'\\/$~;&|<>()`#{}]/.test(text)) return;
    const [at, where] = PLACES_SH[p], g = globSh(text, where), got = g.matched ? g.words.join(" ") : "";
    const goal = at === "photos" && got === "room-1.jpg room-2.jpg room-3.jpg room-4.jpg" ? "jpg"
      : at === "photos" && got === "room-2.jpg room-3.jpg" ? "two"
      : at === "old" && got === "my notes.tmp notes.tmp" ? "notes"
      : at === "home" && g.matched && g.words.includes(".settings") ? "hidden"
      : !g.matched && /[*?[]/.test(text) ? "none" : "";
    if (goal) setWon((w) => new Set(w).add(goal));
  };
  return (
    <section className="box turn lab" aria-label="Try a pattern">
      <div className="head"><span>Try a pattern</span>{count(won, GLOB_GOALS)}</div>
      <div className="pad">
        <div className="tabs" role="group" aria-label="Choose a folder">{PLACES_SH.map(([n], i) => <button key={n} type="button" aria-pressed={i === place} onClick={() => change(i, pattern)}>{n}</button>)}</div>
        <label className="mono">echo <input className="mono long" value={pattern} onChange={(e) => change(place, e.target.value)} autoCapitalize="off" autoCorrect="off" spellCheck={false} aria-label="Pattern" /></label>
        <ul className="shf-names" aria-label={`Names in ${name}`}>{FOLDERS_SH[dir].map((n) => <li key={n} className={r?.matched && r.words.includes(n) ? "on" : ""}>{n}{r?.matched && r.words.includes(n) && <span className="sr"> matched</span>}</li>)}</ul>
        <pre tabIndex={0} className="out" aria-live="polite">{r ? r.words.join(" ") : ""}</pre>
        <p className="lab-says" aria-live="polite">{!pattern ? "Type a pattern." : bad ? "Here, type one pattern only: no spaces, quotes or /." : r!.matched ? `${r!.words.length} ${r!.words.length === 1 ? "word goes" : "words go"} to echo.` : /[*?[]/.test(pattern) ? "Nothing matches, so echo gets the pattern itself, just as you typed it." : "No *, ? or [ ] here: this is an ordinary word, and echo gets it as it is."}</p>
        <Goals items={GLOB_GOALS} won={won} />
      </div>
    </section>
  );
}
