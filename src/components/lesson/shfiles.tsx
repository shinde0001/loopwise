"use client";
import { useState } from "react";
import { count, Goals } from "./start";

/* Interactive parts for the Bash module "Working with files". The rules are exported, so they can be tested. */

type Won = Set<string>;
const add = (set: (f: (w: Won) => Won) => void, ids: (string | false)[]) => set((w) => new Set([...w, ...ids.filter((x): x is string => !!x)]));

/* ---------- head and tail: which lines come out? ---------- */
export const LOANS = ["member;title;days", "Amara;Water;12", "Luis;Blue Hour;31", "Chen;Night Sky;5", "Dana;Harbour;9", "Emil;Long River;17", "Farah;Bees;14"];
export const CUTS = ["head -n", "tail -n", "tail -n +"] as const;
export type Cut = (typeof CUTS)[number];
/** The positions (from 0) of the lines that the command prints. */
export function slice(cut: Cut, n: number, total = LOANS.length) {
  const all = Array.from({ length: total }, (_, i) => i);
  if (cut === "head -n") return all.slice(0, n);
  if (cut === "tail -n") return all.slice(Math.max(0, total - n));
  return all.slice(Math.max(0, n - 1));
}
export const cutCommand = (cut: Cut, n: number) => `${cut}${cut.endsWith("+") ? "" : " "}${n} loans.txt`;
const SLICE_GOALS = [["title", "Show only the heading line."], ["body", "Show every loan, but not the heading."], ["last", "Show only the last two loans."]] as const;

export function SliceLabSh() {
  const [cut, setCut] = useState<Cut>("head -n");
  const [n, setN] = useState(3);
  const [won, setWon] = useState<Won>(new Set());
  const shown = slice(cut, n);
  const change = (c: Cut, k: number) => {
    setCut(c); setN(k);
    const s = slice(c, k).join();
    add(setWon, [s === "0" && "title", s === "1,2,3,4,5,6" && "body", s === "5,6" && "last"]);
  };
  return (
    <section className="box turn lab" aria-label="Cut out the lines you want">
      <div className="head"><span>Cut out the lines you want</span>{count(won, SLICE_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">A small copy of the loan list, with seven lines. Choose the command and the number. The marked lines are the ones it prints.</p>
        <div className="tabs" role="group" aria-label="Command">{CUTS.map((c) => <button key={c} type="button" aria-pressed={c === cut} onClick={() => change(c, n)}>{c === "tail -n +" ? "tail -n +number" : `${c} number`}</button>)}</div>
        <div className="row"><button type="button" className="btn" disabled={n <= 0} onClick={() => change(cut, n - 1)}>Smaller number</button><code>{cutCommand(cut, n)}</code><button type="button" className="btn" disabled={n >= 8} onClick={() => change(cut, n + 1)}>Larger number</button></div>
        <ol className="sh-lines">{LOANS.map((l, i) => <li key={l} className={shown.includes(i) ? "on" : ""}>{l}{shown.includes(i) && <span className="sr"> printed</span>}</li>)}</ol>
        <p className="lab-says" aria-live="polite">{shown.length === 0 ? "Nothing is printed. That is not an error: you asked for no lines." : `${shown.length} of ${LOANS.length} lines: from line ${shown[0] + 1} to line ${shown[shown.length - 1] + 1}.`}</p>
        <Goals items={SLICE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- cp and mv: where does it land? ---------- */
export const TREE_FILES: Record<string, string> = { "books/history.txt": "Ten Bridges", "notes.txt": "new ideas", "report.txt": "loans: 9344" };
export const TREE_FOLDERS = ["backup", "books"];
export const TOOLS = ["cp", "cp -r", "mv"] as const;
export const SOURCES = ["notes.txt", "report.txt", "books"] as const;
export const TARGETS = ["copy.txt", "report.txt", "backup", "shelf"] as const;
export type Tool = (typeof TOOLS)[number];

/** What one command does to the small tree: the files and folders afterwards, and the message. */
export function carry(tool: Tool, from: (typeof SOURCES)[number], to: (typeof TARGETS)[number]) {
  const files = { ...TREE_FILES }, folders = [...TREE_FOLDERS];
  const word = tool.split(" ")[0], isFolder = folders.includes(from);
  const stop = (message: string) => ({ files, folders, message });
  if (tool === "cp" && isFolder) return stop(`cp: -r not specified; omitting directory '${from}'`);
  if (from === to) return stop(`${word}: '${from}' and '${to}' are the same file`);
  const end = folders.includes(to) ? `${to}/${from}` : to;
  if (isFolder && end in files) return stop(`${word}: cannot overwrite non-directory '${end}' with directory '${from}'`);
  const moved = isFolder ? Object.keys(files).filter((f) => f.startsWith(`${from}/`)) : [from];
  if (isFolder) folders.push(end);
  for (const f of moved) {
    files[end + f.slice(from.length)] = files[f];
    if (word === "mv") delete files[f];
  }
  if (word === "mv" && isFolder) folders.splice(folders.indexOf(from), 1);
  return { files, folders, message: "" };
}
const CARRY_GOALS = [["lost", "Destroy the old report without any warning."], ["rename", "Give a file a new name, so that the old name is gone."], ["folder", "Make a second copy of the folder books."]] as const;

export function CopyLabSh() {
  const [tool, setTool] = useState<Tool>("cp");
  const [from, setFrom] = useState<(typeof SOURCES)[number]>("notes.txt");
  const [to, setTo] = useState<(typeof TARGETS)[number]>("copy.txt");
  const [ran, setRan] = useState<ReturnType<typeof carry> | null>(null);
  const [won, setWon] = useState<Won>(new Set());
  const now = ran ?? { files: TREE_FILES, folders: TREE_FOLDERS, message: "" };
  const run = () => {
    const r = carry(tool, from, to);
    setRan(r);
    add(setWon, [
      !Object.values(r.files).includes(TREE_FILES["report.txt"]) && "lost",
      tool === "mv" && from !== "books" && !(from in r.files) && !r.folders.includes(to) && "rename",
      from === "books" && tool === "cp -r" && !r.message && "folder",
    ]);
  };
  const pick = <T extends string>(label: string, value: T, all: readonly T[], set: (v: T) => void) => (
    <label><span className="sr">{label}</span><select className="sh-pick" value={value} onChange={(e) => { set(e.target.value as T); setRan(null); }}>{all.map((o) => <option key={o}>{o}</option>)}</select></label>
  );
  return (
    <section className="box turn lab" aria-label="Where does it land?">
      <div className="head"><span>Where does it land?</span>{count(won, CARRY_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Build one command and run it. Every run starts with the same small folder again, so try the dangerous ones too.</p>
        <div className="line">{pick("Command", tool, TOOLS, setTool)}{pick("Source", from, SOURCES, setFrom)}{pick("Target", to, TARGETS, setTo)}<button type="button" className="btn main" onClick={run}>Run</button></div>
        <ul className="sh-files" aria-label={ran ? "The folder after the command" : "The folder before the command"}>
          {[...now.folders.map((f) => `${f}/`), ...Object.keys(now.files)].sort().map((f) => <li key={f}><b>{f}</b>{now.files[f] !== undefined && <span>holds: {now.files[f]}</span>}</li>)}
        </ul>
        <p className="lab-says" aria-live="polite">{!ran ? "This is the folder before the command." : ran.message || `No message at all. The list above shows the folder after ${tool} ${from} ${to}.`}</p>
        <Goals items={CARRY_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- rm: the line decides what disappears ---------- */
export const PILE = ["notes.tmp", "old/my notes.tmp", "old/notes.tmp", "old/report-2023.txt", "old/report-2024.txt"];
const OLD = PILE.slice(1);
export const REMOVALS = [
  { line: "rm old/*.tmp", gone: ["old/my notes.tmp", "old/notes.tmp"], errors: [], say: "The pattern matched the two .tmp files inside old, and only them." },
  { line: "rm old/* .tmp", gone: OLD, errors: ["rm: cannot remove '.tmp': No such file or directory"], say: "One space made two words. `old/*` means everything in old, reports included. The error about .tmp comes too late." },
  { line: "rm *.tmp", gone: ["notes.tmp"], errors: [], say: "The pattern has no folder in front, so it looks only where you are. The files in old are still there." },
  { line: "rm old/my notes.tmp", gone: ["notes.tmp"], errors: ["rm: cannot remove 'old/my': No such file or directory"], say: "Two words: old/my, which does not exist, and notes.tmp in the folder where you are. That one is gone, and you never meant it." },
  { line: 'rm "old/my notes.tmp"', gone: ["old/my notes.tmp"], errors: [], say: "The quotes keep the name with its space together, as one word." },
  { line: "rm old", gone: [], errors: ["rm: cannot remove 'old': Is a directory"], say: "rm alone does not remove folders. This refusal protects you." },
  { line: "rm -r old", gone: OLD, errors: [], say: "-r removes the folder and everything inside it, without one question." },
] as const;
const REMOVE_GOALS = [["clean", "Remove both .tmp files inside old, and nothing else."], ["space", "Find the line where one space removes the reports."], ["wrong", "Find the line that removes a file in a folder you did not name."]] as const;

export function RemoveLabSh() {
  const [at, setAt] = useState<number | null>(null);
  const [ran, setRan] = useState(false);
  const [won, setWon] = useState<Won>(new Set());
  const r = at === null ? null : REMOVALS[at];
  const gone: readonly string[] = r && ran ? r.gone : [];
  const run = () => {
    setRan(true);
    add(setWon, [at === 0 && "clean", at === 1 && "space", at === 3 && "wrong"]);
  };
  return (
    <section className="box turn lab" aria-label="Before you press Enter">
      <div className="head"><span>Before you press Enter</span>{count(won, REMOVE_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Choose a line. Say to yourself which files it will remove. Only then run it.</p>
        <div className="sh-choices" role="group" aria-label="Commands">{REMOVALS.map((c, i) => <button key={c.line} type="button" className="btn" aria-pressed={i === at} onClick={() => { setAt(i); setRan(false); }}><code>{c.line}</code></button>)}</div>
        <ul className="sh-files">{PILE.map((f) => <li key={f} className={gone.includes(f) ? "gone" : ""}><b>{f}</b>{gone.includes(f) && <span>removed</span>}</li>)}</ul>
        <div className="row"><button type="button" className="btn main" disabled={at === null || ran} onClick={run}>Run it</button></div>
        <p className="lab-says" aria-live="polite">{!r ? "All five files are here." : !ran ? "Which names will disappear? Decide, then press Run it." : <>{r.errors.map((e) => <code key={e}>{e} </code>)}{r.say.replace(/`/g, "")}</>}</p>
        <Goals items={REMOVE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- > >> 2> : what goes where ---------- */
export const LIST = "Emma\nUlysses\n";
export const COMMANDS = ["echo Dune", "cat list.txt", "cat lost.txt", "head -n 1 list.txt"] as const;
export const ARROWS = ["no arrow", ">", ">>", "2>"] as const;
export const FILES = ["list.txt", "new.txt"] as const;
export type Arrow = (typeof ARROWS)[number];
export type Command = (typeof COMMANDS)[number];

/** What one line leaves behind. A file that does not exist is null. */
export function redirect(command: Command, arrow: Arrow, file: (typeof FILES)[number]) {
  const files: Record<(typeof FILES)[number], string | null> = { "list.txt": LIST, "new.txt": null };
  if (arrow === ">" || arrow === "2>") files[file] = "";
  else if (arrow === ">>") files[file] ??= "";
  let out = "", error = "";
  if (command === "echo Dune") out = "Dune\n";
  else if (command === "cat lost.txt") error = "cat: lost.txt: No such file or directory\n";
  else if (command === "cat list.txt" && arrow === ">>" && file === "list.txt") error = "cat: list.txt: input file is output file\n";
  else out = command === "cat list.txt" ? files["list.txt"]! : files["list.txt"]!.split(/(?<=\n)/)[0];
  let screen = "";
  if (arrow === "no arrow") screen = out + error;
  else if (arrow === "2>") { files[file] += error; screen = out; }
  else { files[file] += out; screen = error; }
  return { screen, files };
}
const ARROW_GOALS = [["more", "Add a line to list.txt without losing one."], ["empty", "Leave list.txt completely empty."], ["caught", "Catch an error message in a file."]] as const;

export function RedirectLabSh() {
  const [command, setCommand] = useState<Command>("echo Dune");
  const [arrow, setArrow] = useState<Arrow>("no arrow");
  const [file, setFile] = useState<(typeof FILES)[number]>("list.txt");
  const [ran, setRan] = useState<ReturnType<typeof redirect> | null>(null);
  const [won, setWon] = useState<Won>(new Set());
  const run = () => {
    const r = redirect(command, arrow, file);
    setRan(r);
    const list = r.files["list.txt"]!;
    add(setWon, [list.startsWith(LIST) && list.length > LIST.length && "more", list === "" && "empty", arrow === "2>" && !!r.files[file] && "caught"]);
  };
  const pick = <T extends string>(label: string, value: T, all: readonly T[], set: (v: T) => void) => (
    <label><span className="sr">{label}</span><select className="sh-pick" value={value} onChange={(e) => { set(e.target.value as T); setRan(null); }}>{all.map((o) => <option key={o}>{o}</option>)}</select></label>
  );
  const now = ran?.files ?? { "list.txt": LIST, "new.txt": null };
  return (
    <section className="box turn lab" aria-label="Where do the words go?">
      <div className="head"><span>Where do the words go?</span>{count(won, ARROW_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">The file list.txt holds two titles. The file lost.txt does not exist. Build a line, guess, then run it.</p>
        <div className="line">{pick("Command", command, COMMANDS, setCommand)}{pick("Arrow", arrow, ARROWS, setArrow)}{arrow !== "no arrow" && pick("File", file, FILES, setFile)}<button type="button" className="btn main" onClick={run}>Run</button></div>
        <div aria-live="polite">
          <p className="small muted">The screen</p>
          <pre tabIndex={0} className="out">{ran ? ran.screen || <span className="none">nothing appears</span> : <span className="none">not run yet</span>}</pre>
          <div className="side-by-side">{FILES.map((f) => <div key={f}><b>{f}</b><pre tabIndex={0} className="out">{now[f] ?? <span className="none">does not exist</span>}{now[f] === "" && <span className="none">empty</span>}</pre></div>)}</div>
        </div>
        <Goals items={ARROW_GOALS} won={won} />
      </div>
    </section>
  );
}
