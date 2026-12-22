"use client";
import { useState } from "react";
import { count, Goals } from "./start";

/* Interactive parts for the Bash Intermediate module "Patterns". The rules are exported, so they can be tested against real Bash. */

const useWon = () => {
  const [won, setWon] = useState(new Set<string>());
  return [won, (...ids: (string | false)[]) => { const n = ids.filter((x): x is string => !!x && !won.has(x)); if (n.length) setWon(new Set([...won, ...n])); }] as const;
};
function Pick<T extends string>({ label, all, value, set, say = (x) => x }: { label: string; all: readonly T[]; value: T; set: (x: T) => void; say?: (x: T) => string }) {
  return <div className="row shp-row" role="group" aria-label={label}><span className="shp-who">{label}</span>{all.map((x) => <button key={x} type="button" className="btn mono" aria-pressed={x === value} onClick={() => set(x)}>{say(x)}</button>)}</div>;
}

/* ---------- grep -E: build a pattern from pieces ---------- */
export const NOTES = ["Amara: renew card H-1042", "Luis: call back before 17:30", "Chen: lost card H-2210, new card H-2318", "Dana: ask for the H-shaped shelf", "Emil: old card H-77, please replace", "Farah: opened 2024-10-07, all fine"];
export const PIECES = ["H", "-", ".", "[0-9]", "[a-z]"] as const;
export const REPEATS = ["+", "*", "?"] as const;
export interface HitSh { line: string; parts: { text: string; hit: boolean }[] }
/** The lines that match, cut into matched and other parts. An empty match is not a part, just as in `grep -o`. */
export function regexSh(lines: readonly string[], pattern: string): HitSh[] {
  return lines.filter((l) => new RegExp(pattern).test(l)).map((line) => {
    const parts: HitSh["parts"] = [];
    let at = 0;
    for (const m of line.matchAll(new RegExp(pattern, "g"))) {
      if (!m[0]) continue;
      if (m.index > at) parts.push({ text: line.slice(at, m.index), hit: false });
      parts.push({ text: m[0], hit: true });
      at = m.index + m[0].length;
    }
    if (at < line.length) parts.push({ text: line.slice(at), hit: false });
    return { line, parts };
  });
}
export const onlySh = (hits: readonly HitSh[]) => hits.flatMap((h) => h.parts.filter((p) => p.hit).map((p) => p.text));
const REGEX_GOALS = [["cards", "Print the three lines with a card number, and not the one about the shelf."], ["only", "Print the four card numbers, complete, and nothing else."], ["all", "Use [0-9] and * so that every line matches, even the one without any digit."]] as const;
export function RegexLabSh() {
  const [list, setList] = useState<string[]>(["H"]);
  const [only, setOnly] = useState(false);
  const [won, win] = useWon();
  const repeat = (x?: string) => !x || (REPEATS as readonly string[]).includes(x);
  const set = (l: string[], o: boolean) => {
    setList(l); setOnly(o);
    if (!l.length) return;
    const p = l.join(""), hits = regexSh(NOTES, p);
    win(!o && hits.map((h) => NOTES.indexOf(h.line)).join() === "0,2,4" && "cards", o && onlySh(hits).join() === "H-1042,H-2210,H-2318,H-77" && "only", p.includes("[0-9]*") && hits.length === NOTES.length && "all");
  };
  const hits = list.length ? regexSh(NOTES, list.join("")) : [];
  const small = onlySh(hits);
  const full = list.length >= 8;
  return (
    <section className="box turn lab" aria-label="Build a pattern">
      <div className="head"><span>Build a pattern</span>{count(won, REGEX_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Add pieces one after another. The coloured parts are what the pattern matched.</p>
        <div className="row shp-row" role="group" aria-label="One sign"><span className="shp-who">One sign</span>{PIECES.map((p) => <button key={p} type="button" className="btn mono" disabled={full} onClick={() => set([...list, p], only)}>{p}</button>)}</div>
        <div className="row shp-row" role="group" aria-label="How often"><span className="shp-who">How often</span>{REPEATS.map((p) => <button key={p} type="button" className="btn mono" disabled={full || repeat(list.at(-1))} onClick={() => set([...list, p], only)}>{p}</button>)}</div>
        <div className="row"><button type="button" className="btn" aria-pressed={only} onClick={() => set(list, !only)}>-o, only the match</button><button type="button" className="btn quiet" disabled={!list.length} onClick={() => set(list.slice(0, -1), only)}>Remove the last piece</button><button type="button" className="btn quiet" disabled={!list.length} onClick={() => set([], only)}>Start over</button></div>
        <p className="mono sh-line">{list.length ? `grep -E${only ? "o" : ""} '${list.join("")}' notes.txt` : "Add a piece."}</p>
        <pre className="out" aria-live="polite">{only && small.length ? small.map((t, i) => <span key={i}><mark className="shp-hit">{t}</mark>{"\n"}</span>)
          : !only && hits.length ? hits.map((h) => <span key={h.line}>{h.parts.map((p, i) => (p.hit ? <mark key={i} className="shp-hit">{p.text}</mark> : p.text))}{"\n"}</span>)
          : <span className="none">Nothing on the screen.</span>}</pre>
        <Goals items={REGEX_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- anchors, groups and repeats: accept the right lines only ---------- */
export const CARDS = [["C-1042", true], ["H-2210", true], ["H-10427", false], ["XH-2210", false], ["L-77", false], ["B-3001", false], ["L-3318 lost", false], ["L-4006", true]] as const;
export const ANCHOR_PARTS = { start: ["", "^"], letter: ["H", "C|H|L", "(C|H|L)"], digits: ["[0-9]+", "[0-9]{4}", "[0-9]{2,4}"], end: ["", "$"] } as const;
export type AnchorSet = { [K in keyof typeof ANCHOR_PARTS]: (typeof ANCHOR_PARTS)[K][number] };
export const anchorPattern = (s: AnchorSet) => `${s.start}${s.letter}-${s.digits}${s.end}`;
export const anchorSh = (s: AnchorSet) => CARDS.map(([c]) => c).filter((c) => new RegExp(anchorPattern(s)).test(c));
const ANCHOR_GOALS = [["exact", "Accept the three good card numbers, and nothing else."], ["loose", "Use both ^ and $, and still let XH-2210 in."], ["short", "Let the short number L-77 in, but no number with five digits."]] as const;
export function AnchorLabSh() {
  const [s, setS] = useState<AnchorSet>({ start: "", letter: "H", digits: "[0-9]+", end: "" });
  const [won, win] = useWon();
  const set = (part: Partial<AnchorSet>) => {
    const t = { ...s, ...part }, got = anchorSh(t) as readonly string[];
    setS(t);
    win(CARDS.every(([c, good]) => got.includes(c) === good) && "exact", !!t.start && !!t.end && got.includes("XH-2210") && "loose", got.includes("L-77") && !got.includes("H-10427") && "short");
  };
  const got = anchorSh(s) as readonly string[];
  const wrong = CARDS.filter(([c, good]) => got.includes(c) !== good).length;
  return (
    <section className="box turn lab" aria-label="Guard the list">
      <div className="head"><span>Guard the list</span>{count(won, ANCHOR_GOALS)}</div>
      <div className="pad">
        <Pick label="Start" all={ANCHOR_PARTS.start} value={s.start} set={(start) => set({ start })} say={(x) => x || "nothing"} />
        <Pick label="Letter" all={ANCHOR_PARTS.letter} value={s.letter} set={(letter) => set({ letter })} />
        <Pick label="Digits" all={ANCHOR_PARTS.digits} value={s.digits} set={(digits) => set({ digits })} />
        <Pick label="End" all={ANCHOR_PARTS.end} value={s.end} set={(end) => set({ end })} say={(x) => x || "nothing"} />
        <p className="mono sh-line">grep -E &apos;{anchorPattern(s)}&apos; cards.txt</p>
        <ul className="shp-cards">{CARDS.map(([c, good]) => <li key={c} className={got.includes(c) ? "on" : ""}><span className="mono">{c}</span><span>{got.includes(c) ? (good ? "printed" : "printed, but not a good card") : good ? "a good card, but left out" : "left out"}</span></li>)}</ul>
        <p className="lab-says" aria-live="polite">{wrong ? `${wrong} of ${CARDS.length} lines are judged wrongly.` : "Every line is judged correctly."}</p>
        <Goals items={ANCHOR_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- [[ =~ ]] and BASH_REMATCH ---------- */
export const TYPED = ["H-1042", "C-7", "h-1042", "H-1042 lost", "H 1042"] as const;
export const RES = ["([CHL])-([0-9]+)", "^([CHL])-([0-9]+)$"] as const;
/** What BASH_REMATCH holds after `[[ value =~ $re ]]`, or null when there is no match. A quoted pattern is plain text. */
export function matchSh(value: string, re: string, quoted: boolean): string[] | null {
  if (quoted) return value.includes(re) ? [re] : null;
  const m = value.match(new RegExp(re));
  return m && [...m].map((x) => x ?? "");
}
const MATCH_GOALS = [["split", "Split H-1042 into its letter and its number."], ["part", "Accept a text that is more than a card number. Compare [0] with what was typed."], ["quoted", "Break a pattern that worked, only by adding quotes."]] as const;
export function MatchLabSh() {
  const [value, setValue] = useState<string>("h-1042");
  const [re, setRe] = useState<string>(RES[1]);
  const [quoted, setQuoted] = useState(false);
  const [won, win] = useWon();
  const set = (v: string, r: string, q: boolean) => {
    setValue(v); setRe(r); setQuoted(q);
    const m = matchSh(v, r, q);
    win(v === "H-1042" && !!m && m.length === 3 && "split", !!m && m[0] !== v && "part", q && !m && !!matchSh(v, r, false) && "quoted");
  };
  const m = matchSh(value, re, quoted);
  return (
    <section className="box turn lab" aria-label="Match and take apart">
      <div className="head"><span>Match and take apart</span>{count(won, MATCH_GOALS)}</div>
      <div className="pad">
        <Pick label="card" all={TYPED} value={value as (typeof TYPED)[number]} set={(v) => set(v, re, quoted)} />
        <Pick label="re" all={RES} value={re as (typeof RES)[number]} set={(r) => set(value, r, quoted)} />
        <div className="row"><button type="button" className="btn" aria-pressed={quoted} onClick={() => set(value, re, !quoted)}>Put $re in quotes</button></div>
        <pre className="codeview sh-cmd"><code>{`card='${value}'\nre='${re}'\n[[ $card =~ ${quoted ? '"$re"' : "$re"} ]]`}</code></pre>
        <div aria-live="polite">
          <p className="lab-says">{m ? "It matches. The exit status is 0." : "No match. The exit status is 1, and BASH_REMATCH is empty."}</p>
          {m && <ul className="shp-cards">{m.map((x, i) => <li key={i} className="on"><span className="mono">{`\${BASH_REMATCH[${i}]}`}</span><span className="mono">{x}</span></li>)}</ul>}
        </div>
        <Goals items={MATCH_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- ${path%pattern}: cut from the front or from the end ---------- */
export const PATHS = ["photos/room-1.jpg", "old/my notes.tmp", "backup.tar.gz", "hill.2/readme"] as const;
export const CUTS = ["#", "##", "%", "%%"] as const;
export const GLOBS = ["*/", "/*", "*.", ".*", ".jpg"] as const;
export type CutKind = (typeof CUTS)[number];
/** The part that is removed and the part that is left. The patterns here use only the star. */
export function trimSh(path: string, cut: CutKind, glob: string) {
  const whole = new RegExp(`^${glob.split("*").map((x) => x.replace(/[./]/g, "\\$&")).join("[^]*")}$`);
  const sizes = Array.from({ length: path.length + 1 }, (_, i) => (cut.length === 2 ? path.length - i : i));
  const front = cut[0] === "#";
  const n = sizes.find((k) => whole.test(front ? path.slice(0, k) : path.slice(path.length - k))) ?? 0;
  return front ? { gone: path.slice(0, n), left: path.slice(n), front } : { gone: path.slice(path.length - n), left: path.slice(0, path.length - n), front };
}
const TRIM_GOALS = [["name", "Get only the file name of the photo, without its folder."], ["both", "Remove both endings of backup.tar.gz in one go."], ["harm", "Damage hill.2/readme: lose the file name although you only wanted to remove an ending."]] as const;
export function TrimLabSh() {
  const [path, setPath] = useState<string>(PATHS[0]);
  const [cut, setCut] = useState<CutKind>("#");
  const [glob, setGlob] = useState<string>(GLOBS[2]);
  const [won, win] = useWon();
  const set = (p: string, c: CutKind, g: string) => {
    setPath(p); setCut(c); setGlob(g);
    const { left } = trimSh(p, c, g);
    win(p === PATHS[0] && left === "room-1.jpg" && "name", p === "backup.tar.gz" && left === "backup" && "both", p === "hill.2/readme" && g === ".*" && left === "hill" && "harm");
  };
  const r = trimSh(path, cut, glob);
  const gone = r.gone && <del className="shp-gone">{r.gone}</del>;
  return (
    <section className="box turn lab" aria-label="Cut a path">
      <div className="head"><span>Cut a path</span>{count(won, TRIM_GOALS)}</div>
      <div className="pad">
        <Pick label="path" all={PATHS} value={path as (typeof PATHS)[number]} set={(p) => set(p, cut, glob)} />
        <Pick label="Cut" all={CUTS} value={cut} set={(c) => set(path, c, glob)} />
        <Pick label="Pattern" all={GLOBS} value={glob as (typeof GLOBS)[number]} set={(g) => set(path, cut, g)} />
        <p className="mono sh-line">{`echo "\${path${cut}${glob}}"`}</p>
        <div aria-live="polite">
          <p className="mono shp-path">{r.front && gone}<span>{r.left}</span>{!r.front && gone}</p>
          <p className="lab-says">{r.gone ? <>Removed: <code>{r.gone}</code>. Left: <code>{r.left || "nothing"}</code></> : `The pattern does not fit at the ${r.front ? "front" : "end"}. Nothing is removed, and there is no error.`}</p>
        </div>
        <Goals items={TRIM_GOALS} won={won} />
      </div>
    </section>
  );
}
