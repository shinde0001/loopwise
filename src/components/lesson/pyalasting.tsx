"use client";
import { useState } from "react";
import { count, Goals } from "./start";

/* Interactive parts for the Python Advanced modules "Security", "Speed" and "Code that lasts".
   The rules are exported, so they can be tested against real Python. */

const add = (won: Set<string>, ids: readonly (string | false)[]) => new Set([...won, ...ids.filter((x): x is string => !!x)]);
const big = (n: number) => n.toLocaleString("en-US");
const Table = ({ head, rows, label }: { head: readonly string[]; rows: readonly (readonly string[])[]; label: string }) => (
  <div tabIndex={0} aria-label={label} style={{ overflowX: "auto" }}>
    <table className="cpa-table">
      <thead><tr>{head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
      <tbody>{rows.map((r) => <tr key={r[0]}>{r.map((c, i) => (i === 0 ? <th key={i} scope="row">{c}</th> : <td key={i} className="mono">{c}</td>))}</tr>)}</tbody>
    </table>
  </div>
);

/* ---------- Passwords: what a thief sees in a stolen table ---------- */
export const HASH_USERS = [
  { name: "ana", password: "summer24", salt: "5f1c9e02", common: true },
  { name: "ben", password: "summer24", salt: "a73d40b8", common: true },
  { name: "cleo", password: "Tr4m-violet-88", salt: "0e9b6d21", common: false },
] as const;
export const HASH_WAYS = ["plain text", "sha256", "sha256 + salt", "scrypt + salt"] as const;
export type HashWay = (typeof HASH_WAYS)[number];
/** The first 12 hex digits of the real values. The salts are fixed here only so that the table stays the same. */
export const STORED: Record<HashWay, readonly string[]> = {
  "plain text": ["summer24", "summer24", "Tr4m-violet-88"],
  sha256: ["2d952035ac63", "2d952035ac63", "57f5b78b00d5"],
  "sha256 + salt": ["7c0d09f2c3a0", "a86212f3735a", "4fdbea28acf0"],
  "scrypt + salt": ["957780552b7c", "92b1f929001a", "df74e692cc59"],
};
export const GUESSES = 10_000;
/** One scrypt with n=2**14, r=8, p=1 counted as this many fast hashes. Measured: about 70,000 on one laptop. */
export const SCRYPT_COST = 50_000;
/** What a thief with a list of 10,000 common passwords gets, and how many hash steps it costs. */
export function attack(way: HashWay) {
  const cracked = HASH_USERS.filter((u) => way === "plain text" || u.common).map((u) => u.name);
  const salted = way.includes("salt");
  const steps = way === "plain text" ? 0 : GUESSES * (salted ? HASH_USERS.length : 1) * (way.startsWith("scrypt") ? SCRYPT_COST : 1);
  const twins = new Set(STORED[way]).size < HASH_USERS.length;
  return { cracked, steps, twins };
}
const HASH_GOALS = [["twins", "Find a way of storing that shows who shares a password."], ["salt", "Hide the twins."], ["slow", "Make the thief do more than a billion steps."], ["weak", "See what no way of storing can save."]] as const;
export function HashLabPy() {
  const [way, setWay] = useState<HashWay>("plain text");
  const [tried, setTried] = useState(false);
  const [won, setWon] = useState(new Set<string>());
  const a = attack(way);
  const pick = (w: HashWay) => {
    setWay(w); setTried(false);
    const r = attack(w);
    setWon((x) => add(x, [w !== "plain text" && r.twins && "twins", w !== "plain text" && !r.twins && "salt"]));
  };
  const run = () => { setTried(true); setWon((x) => add(x, [a.steps > 1e9 && "slow", way !== "plain text" && a.cracked.length > 0 && "weak"])); };
  return (
    <section className="box turn lab" aria-label="What the thief sees">
      <div className="head"><span>What the thief sees</span>{count(won, HASH_GOALS)}</div>
      <div className="pad">
        <p>A copy of the user table was stolen. Choose how the passwords were stored.</p>
        <div className="row" role="group" aria-label="How the passwords were stored">
          {HASH_WAYS.map((w) => <button key={w} type="button" className="btn" aria-pressed={w === way} onClick={() => pick(w)}>{w}</button>)}
        </div>
        <Table label="The stolen table" head={["user", way.includes("salt") ? "salt" : "", "stored"].filter(Boolean)} rows={HASH_USERS.map((u, i) => [u.name, ...(way.includes("salt") ? [u.salt] : []), STORED[way][i] + (way === "plain text" ? "" : "...")])} />
        <div className="row"><button type="button" className="btn" onClick={run}>Try 10,000 common passwords</button></div>
        <p className="lab-says" aria-live="polite">{!tried
          ? (way === "plain text" ? "No guessing needed: the thief reads every password." : a.twins ? "Two rows are equal. The thief knows that ana and ben share a password." : "Every row looks different, even for the same password.")
          : way === "plain text" ? "Nothing to try: all three passwords are already readable."
          : `${big(a.steps)} hash steps. Cracked: ${a.cracked.join(" and ")}. cleo's password is not on the list.${way.startsWith("scrypt") ? " Each guess is slow, so the thief needs far more time and money." : " A graphics card does billions of fast hashes in a second."}`}</p>
        <p className="muted">In this lab, one scrypt counts as {big(SCRYPT_COST)} fast hashes. On the computer where this lab was written, it was about 70,000.</p>
        <Goals items={HASH_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Tokens: change a signed token and see what the server says ---------- */
export const TOKEN_DATA = "user=ana;until=90";
/** The real HMAC-SHA256 tags with the key b"station-key-2026" (and one with a wrong key). */
export const TAGS: Record<string, string> = {
  "user=ana;until=90": "8a887cf843c504e8c645a74283a3e4f3d60d0b00540ec9bdad2a3d946563eaa9",
  "user=noor;until=90": "9aad7951b75f765aa7b629f799f477d7bdee897c6494aee0fb68a30558d2db97",
  "user=ana;until=999": "395f456ae4a52836035e03666915c43263da9985bfd2d806dd5038991db8ec61",
};
export const GUESSED_TAG = "bc4a84eda1c4a7a595dad2281af8d199239861172e762cb38974d8481a5b867f";
export const TOKEN_ACTS = [
  { id: "send", label: "Send it at minute 30", data: TOKEN_DATA, tag: TAGS[TOKEN_DATA], now: 30 },
  { id: "noor", label: "Change ana to noor", data: "user=noor;until=90", tag: TAGS[TOKEN_DATA], now: 30 },
  { id: "until", label: "Change 90 to 999", data: "user=ana;until=999", tag: TAGS[TOKEN_DATA], now: 30 },
  { id: "letter", label: "Change one letter of the tag", data: TOKEN_DATA, tag: "9" + TAGS[TOKEN_DATA].slice(1), now: 30 },
  { id: "guess", label: "Sign noor with a guessed key", data: "user=noor;until=90", tag: GUESSED_TAG, now: 30 },
  { id: "late", label: "Send it at minute 95", data: TOKEN_DATA, tag: TAGS[TOKEN_DATA], now: 95 },
] as const;
/** The server: first the tag, then the time. Only the server knows the key, so it can make the right tag. */
export function readToken(data: string, tag: string, now: number) {
  if (TAGS[data] !== tag) return "refused: the tag does not fit";
  const until = Number(data.split(";")[1].split("=")[1]);
  return now >= until ? "refused: expired" : `hello ${data.split(";")[0].split("=")[1]}`;
}
const TOKEN_GOALS = [["ok", "Get a hello."], ["tamper", "Try to become noor."], ["late", "Let the token run out."], ["all", "Try all six."]] as const;
export function TokenLabPy() {
  const [act, setAct] = useState<(typeof TOKEN_ACTS)[number] | null>(null);
  const [seen, setSeen] = useState(new Set<string>());
  const [won, setWon] = useState(new Set<string>());
  const press = (a: (typeof TOKEN_ACTS)[number]) => {
    setAct(a);
    const s = new Set([...seen, a.id]);
    setSeen(s);
    const r = readToken(a.data, a.tag, a.now);
    setWon((w) => add(w, [r.startsWith("hello") && "ok", (a.id === "noor" || a.id === "guess") && "tamper", a.id === "late" && "late", s.size === TOKEN_ACTS.length && "all"]));
  };
  return (
    <section className="box turn lab" aria-label="Change a signed token">
      <div className="head"><span>Change a signed token</span>{count(won, TOKEN_GOALS)}</div>
      <div className="pad">
        <p>The app got this token at login. Anybody can read the data part. Only the server knows the key that made the tag.</p>
        <pre className="out" tabIndex={0} aria-label="The token">{`${act?.data ?? TOKEN_DATA}.${(act?.tag ?? TAGS[TOKEN_DATA]).slice(0, 16)}...`}</pre>
        <div className="row" role="group" aria-label="What to send">
          {TOKEN_ACTS.map((a) => <button key={a.id} type="button" className="btn" aria-pressed={act?.id === a.id} onClick={() => press(a)}>{a.label}</button>)}
        </div>
        <p className="lab-says" aria-live="polite">{act ? `The server says: ${readToken(act.data, act.tag, act.now)}` : "Choose what to send."}</p>
        <Goals items={TOKEN_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Untrusted input: three ways to check a number of bikes ---------- */
export const DOOR_INPUTS = ["3", "-40", "abc", "3.5", "999999999", "", " 7 ", "٣"] as const;
export const DOOR_CHECKS = ["no check", "deny list", "allow list"] as const;
export type DoorCheck = (typeof DOOR_CHECKS)[number];
/** What happens to a stock of 5 bikes when a partner asks to return `text` bikes. */
export function door(text: string, check: DoorCheck): string {
  if (check === "deny list" && text.startsWith("-")) return "refused";
  let n: number;
  const t = text.trim();
  const digits = [...t].map((c) => (c === "٣" ? "3" : c)).join("");
  if (/^[+-]?\d+$/.test(digits)) n = Number(digits);
  else return check === "allow list" ? "refused" : "crash: ValueError";
  if (check === "allow list" && !(n >= 1 && n <= 20)) return "refused";
  return `stock ${5 + n}`;
}
const DOOR_GOALS = [["neg", "Make the stock go below zero."], ["crash", "Make the program crash."], ["miss", "Get past the deny list with a bad number."], ["odd", "Find an input that Python reads in a surprising way."]] as const;
export function DoorLabPy() {
  const [text, setText] = useState<string>(DOOR_INPUTS[0]);
  const [check, setCheck] = useState<DoorCheck>("no check");
  const [won, setWon] = useState(new Set<string>());
  const r = door(text, check);
  const go = (t: string, c: DoorCheck) => {
    setText(t); setCheck(c);
    const x = door(t, c);
    setWon((w) => add(w, [/stock -/.test(x) && "neg", x.startsWith("crash") && "crash", c === "deny list" && x.startsWith("stock") && Number(x.slice(6)) > 100 && "miss", x.startsWith("stock") && (t === "٣" || t === " 7 ") && "odd"]));
  };
  return (
    <section className="box turn lab" aria-label="Checks at the door">
      <div className="head"><span>Checks at the door</span>{count(won, DOOR_GOALS)}</div>
      <div className="pad">
        <p>Park has 5 bikes. A partner sends a text: how many bikes they bring back. The program does <code>stock = 5 + int(text)</code>.</p>
        <div className="row" role="group" aria-label="The text that comes in">
          {DOOR_INPUTS.map((t) => <button key={t} type="button" className="btn mono" aria-pressed={t === text} onClick={() => go(t, check)}>{JSON.stringify(t)}</button>)}
        </div>
        <div className="row" role="group" aria-label="The check">
          {DOOR_CHECKS.map((c) => <button key={c} type="button" className="btn" aria-pressed={c === check} onClick={() => go(text, c)}>{c}</button>)}
        </div>
        <p className="muted">Deny list: refuse a text that starts with a minus. Allow list: only a whole number from 1 to 20.</p>
        <p className="lab-says" aria-live="polite">{JSON.stringify(text)} with {check}: <b>{r}</b>{text === "٣" && r.startsWith("stock") ? ". This is the digit three of Arabic writing, and int() accepts it." : ""}</p>
        <Goals items={DOOR_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Profiling: which part is worth making faster? ---------- */
export const PARTS = [["load", "read the trips", 4], ["names", "look up station names", 48], ["fees", "work out the fees", 5], ["write", "write the report", 3]] as const;
export type PartId = (typeof PARTS)[number][0];
export const FACTORS = [1, 2, 10, 100] as const;
/** Minutes of the whole report when each part is made faster by its factor. */
export const reportMinutes = (f: Record<PartId, number>) => PARTS.reduce((s, [id, , m]) => s + m / f[id], 0);
const SPEED_GOALS = [["small", "Make one small part 100 times faster. How much is saved?"], ["ten", "Bring the report under 10 minutes."], ["one", "Do it by changing only one part."]] as const;
export function SpeedupLabPy() {
  const [f, setF] = useState<Record<PartId, number>>({ load: 1, names: 1, fees: 1, write: 1 });
  const [won, setWon] = useState(new Set<string>());
  const total = reportMinutes(f);
  const set = (id: PartId, x: number) => {
    const g = { ...f, [id]: x }, t = reportMinutes(g), changed = PARTS.filter(([p]) => g[p] > 1).length;
    setF(g);
    setWon((w) => add(w, [id !== "names" && x === 100 && "small", t < 10 && "ten", t < 10 && changed === 1 && "one"]));
  };
  return (
    <section className="box turn lab" aria-label="Where to make it faster">
      <div className="head"><span>Where to make it faster</span>{count(won, SPEED_GOALS)}</div>
      <div className="pad">
        <p>One measured night report took 60 minutes. Choose how much faster each part becomes.</p>
        {PARTS.map(([id, name, m]) => (
          <div key={id} className="row" role="group" aria-label={`${name}, ${m} minutes`}>
            <span style={{ minWidth: "13rem" }}>{name} ({m} min)</span>
            {FACTORS.map((x) => <button key={x} type="button" className="btn" aria-pressed={f[id] === x} onClick={() => set(id, x)}>{x === 1 ? "as is" : `${x} times`}</button>)}
          </div>
        ))}
        <p className="lab-says" aria-live="polite">The report now takes <b>{Math.round(total * 10) / 10} minutes</b>.</p>
        <Goals items={SPEED_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Faster Python: how many comparisons does `in` need? ---------- */
export const SIZES = [10, 1000, 100_000] as const;
export type Where = "first" | "middle" | "missing";
/** Comparisons of `card in blocked`. A list checks from the front. A set jumps to one place and compares there. */
export function comparisons(kind: "list" | "set", n: number, where: Where) {
  if (kind === "set") return where === "missing" ? 0 : 1;
  return where === "first" ? 1 : where === "middle" ? Math.floor(n / 2) + 1 : n;
}
const LOOKUP_GOALS = [["worst", "Make the list compare 100,000 times."], ["set", "Ask the set for a card that is missing."], ["same", "Find the one case where list and set do the same work."]] as const;
export function LookupLabPy() {
  const [n, setN] = useState<number>(1000);
  const [where, setWhere] = useState<Where>("middle");
  const [won, setWon] = useState(new Set<string>());
  const go = (m: number, w: Where) => { setN(m); setWhere(w); setWon((x) => add(x, [comparisons("list", m, w) === 100_000 && "worst", w === "missing" && "set", w === "first" && "same"])); };
  return (
    <section className="box turn lab" aria-label="List or set">
      <div className="head"><span>List or set</span>{count(won, LOOKUP_GOALS)}</div>
      <div className="pad">
        <div className="row" role="group" aria-label="Number of blocked cards">{SIZES.map((m) => <button key={m} type="button" className="btn" aria-pressed={m === n} onClick={() => go(m, where)}>{big(m)} cards</button>)}</div>
        <div className="row" role="group" aria-label="Where the card is">{(["first", "middle", "missing"] as const).map((w) => <button key={w} type="button" className="btn" aria-pressed={w === where} onClick={() => go(n, w)}>{w === "missing" ? "not blocked" : `the ${w} card`}</button>)}</div>
        <Table label="Comparisons" head={["blocked is a", "comparisons for one card"]} rows={[["list", big(comparisons("list", n, where))], ["set", big(comparisons("set", n, where))]]} />
        <p className="lab-says" aria-live="polite">With 50,000 trips a night, the list needs up to {big(comparisons("list", n, where) * 50_000)} comparisons, the set at most {big(50_000)}.</p>
        <Goals items={LOOKUP_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Memory: how many rows are alive at once? ---------- */
export const JOBS = [["sum", "add up the minutes"], ["last", "keep the last 100 rides"], ["sorted", "sort by minutes"], ["count", "count rides per station"]] as const;
export type JobId = (typeof JOBS)[number][0];
/** The most row objects alive at the same moment, as counted in real Python. */
export function peakRows(job: JobId, stream: boolean, n: number) {
  if (!stream || job === "sorted") return n;
  return job === "last" ? 101 : 2;
}
const MEM_GOALS = [["stream", "Add up a million rides with 2 rows in memory."], ["last", "Keep the last 100 rides while streaming."], ["must", "Find the job that needs every row, even when streaming."]] as const;
export function MemoryLabPy() {
  const [job, setJob] = useState<JobId>("sum");
  const [stream, setStream] = useState(false);
  const [won, setWon] = useState(new Set<string>());
  const n = 1_000_000, peak = peakRows(job, stream, n);
  const go = (j: JobId, s: boolean) => { setJob(j); setStream(s); setWon((w) => add(w, [s && j === "sum" && "stream", s && j === "last" && "last", s && j === "sorted" && "must"])); };
  return (
    <section className="box turn lab" aria-label="Rows in memory">
      <div className="head"><span>Rows in memory</span>{count(won, MEM_GOALS)}</div>
      <div className="pad">
        <p>The file has a million rides. Each ride becomes one row object.</p>
        <div className="row" role="group" aria-label="How the file is read">
          <button type="button" className="btn" aria-pressed={!stream} onClick={() => go(job, false)}>rows = list(read(file))</button>
          <button type="button" className="btn" aria-pressed={stream} onClick={() => go(job, true)}>rows = read(file), a generator</button>
        </div>
        <div className="row" role="group" aria-label="The job">{JOBS.map(([id, name]) => <button key={id} type="button" className="btn" aria-pressed={id === job} onClick={() => go(id, stream)}>{name}</button>)}</div>
        <p className="lab-says" aria-live="polite">At most <b>{big(peak)}</b> rows alive at the same time.{peak === 2 ? " The one in use, and the next one while it is read." : peak === 101 ? " The 100 kept, and the new one before the oldest drops out." : ""}</p>
        <Goals items={MEM_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Testing in depth: properties against wrong versions ---------- */
export type FeeVersion = "right" | "edge" | "typo" | "negative";
export const VERSIONS: readonly (readonly [FeeVersion, string])[] = [["right", "the right fee"], ["edge", "< 30 instead of <= 30"], ["typo", "minutes - 100 instead of minutes - 90"], ["negative", "forgets to refuse negative minutes"]];
/** The fee rule of the lesson, and three wrong versions. null means: it raised ValueError. */
export function fee(minutes: number, v: FeeVersion): number | null {
  if (minutes < 0 && v !== "negative") return null;
  if (v === "edge" ? minutes < 30 : minutes <= 30) return 0;
  if (minutes <= 90) return 100 + 10 * (minutes - 30);
  return 700 + 5 * (minutes - (v === "typo" ? 100 : 90));
}
export const PROPS = [["order", "A longer ride never costs less (0 to 1000)"], ["free", "The first 30 minutes are free"], ["refuse", "Negative minutes are refused (-100 to -1)"]] as const;
export type PropId = (typeof PROPS)[number][0];
/** The smallest input that breaks the property, or null when the version passes. */
export function firstFailure(p: PropId, v: FeeVersion): number | null {
  if (p === "order") { for (let m = 0; m < 1000; m++) if ((fee(m + 1, v) ?? 0) < (fee(m, v) ?? 0)) return m + 1; return null; }
  if (p === "free") { for (let m = 0; m <= 30; m++) if (fee(m, v) !== 0) return m; return null; }
  for (let m = -100; m < 0; m++) if (fee(m, v) !== null) return m;
  return null;
}
const PROP_GOALS = [["typo", "Catch the typo."], ["all", "Catch every wrong version."], ["few", "Catch them all with as few properties as possible."]] as const;
export function PropertyLabPy() {
  const [on, setOn] = useState<PropId[]>(["order"]);
  const [won, setWon] = useState(new Set<string>());
  const caught = (v: FeeVersion, ps: PropId[]) => ps.map((p) => [p, firstFailure(p, v)] as const).find(([, f]) => f !== null);
  const toggle = (p: PropId) => {
    const ps = on.includes(p) ? on.filter((x) => x !== p) : [...on, p];
    setOn(ps);
    const all = VERSIONS.every(([v]) => v === "right" || caught(v, ps));
    setWon((w) => add(w, [!!caught("typo", ps) && "typo", all && "all", all && ps.length === 3 && "few"]));
  };
  return (
    <section className="box turn lab" aria-label="Properties against wrong versions">
      <div className="head"><span>Properties against wrong versions</span>{count(won, PROP_GOALS)}</div>
      <div className="pad">
        <p>The fee: up to 30 minutes free, then 100 plus 10 a minute up to 90 minutes, then 700 plus 5 a minute. Switch properties on and off.</p>
        <div className="row" role="group" aria-label="Properties, press again to switch off">{PROPS.map(([id, text]) => <button key={id} type="button" className="btn" aria-pressed={on.includes(id)} onClick={() => toggle(id)}>{text}</button>)}</div>
        <Table label="Results for each version" head={["version", "result"]} rows={VERSIONS.map(([v, name]) => { const c = caught(v, on); return [name, c ? `caught at ${c[1]} minutes` : "passes"]; })} />
        <p className="lab-says" aria-live="polite">{on.length ? `${VERSIONS.filter(([v]) => v !== "right" && caught(v, on)).length} of 3 wrong versions caught. The right fee must pass every property.` : "No property is on, so every version passes."}</p>
        <Goals items={PROP_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Packaging: the next version number ---------- */
export const CHANGES = [["fix", "fix a bug, nothing else changes"], ["add", "add a new function"], ["break", "rename a function that others call"]] as const;
export type ChangeId = (typeof CHANGES)[number][0];
export function nextVersion(v: readonly [number, number, number], c: ChangeId): [number, number, number] {
  if (c === "fix") return [v[0], v[1], v[2] + 1];
  if (c === "add") return [v[0], v[1] + 1, 0];
  return [v[0] + 1, 0, 0];
}
/** Does a version fit `>=1.4,<2`? */
export const fitsRange = (v: readonly number[]) => (v[0] > 1 || (v[0] === 1 && v[1] >= 4)) && v[0] < 2;
const SEMVER_GOALS = [["fix", "Release a fix."], ["out", "Make a version that the partners' rule no longer installs."], ["two", "Release two new functions in a row."]] as const;
export function SemverLabPy() {
  const [v, setV] = useState<[number, number, number]>([1, 4, 2]);
  const [last, setLast] = useState<ChangeId | null>(null);
  const [won, setWon] = useState(new Set<string>());
  const go = (c: ChangeId) => { const n = nextVersion(v, c); setV(n); setLast(c); setWon((w) => add(w, [c === "fix" && "fix", !fitsRange(n) && "out", c === "add" && last === "add" && "two"])); };
  return (
    <section className="box turn lab" aria-label="The next version">
      <div className="head"><span>The next version</span>{count(won, SEMVER_GOALS)}</div>
      <div className="pad">
        <p>The partners install <code>bikehire&gt;=1.4,&lt;2</code>. Choose what the next release changes.</p>
        <div className="row" role="group" aria-label="What changes">{CHANGES.map(([id, text]) => <button key={id} type="button" className="btn" onClick={() => go(id)}>{text}</button>)}</div>
        <div className="row"><button type="button" className="btn" onClick={() => { setV([1, 4, 2]); setLast(null); }}>Back to 1.4.2</button></div>
        <p className="lab-says" aria-live="polite">Version <b className="mono">{v.join(".")}</b>. {fitsRange(v) ? "The partners get it with their next install." : "Their rule stops at 2: they stay on the old version until they choose to move."}</p>
        <Goals items={SEMVER_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Architecture: which imports keep the layers apart? ---------- */
export const LAYER_OF = { "main.py": 3, "web.py": 3, "storage.py": 2, "rentals.py": 1, "fees.py": 0, sqlite3: 2, "http.server": 3 } as const;
export type ModuleName = keyof typeof LAYER_OF;
export const IMPORTS: readonly (readonly [ModuleName, ModuleName])[] = [["main.py", "rentals.py"], ["main.py", "storage.py"], ["web.py", "rentals.py"], ["rentals.py", "fees.py"], ["fees.py", "sqlite3"], ["rentals.py", "web.py"], ["storage.py", "sqlite3"], ["fees.py", "http.server"]];
/** The rule: a module may import only from its own layer or a layer further in. */
export const allowed = (from: ModuleName, to: ModuleName) => LAYER_OF[to] <= LAYER_OF[from];
const LAYER_GOALS = [["bad", "Find an import that breaks the rule."], ["clean", "Keep only imports that follow the rule."], ["full", "Keep every import that is allowed, and none that is not."]] as const;
export function LayerLabPy() {
  const [on, setOn] = useState<number[]>([0, 3]);
  const [won, setWon] = useState(new Set<string>());
  const toggle = (i: number) => {
    const next = on.includes(i) ? on.filter((x) => x !== i) : [...on, i];
    setOn(next);
    const ok = next.every((k) => allowed(...IMPORTS[k])), all = IMPORTS.every(([f, t], k) => allowed(f, t) === next.includes(k));
    setWon((w) => add(w, [!allowed(...IMPORTS[i]) && next.includes(i) && "bad", ok && next.length > 2 && "clean", all && "full"]));
  };
  const broken = on.filter((k) => !allowed(...IMPORTS[k]));
  return (
    <section className="box turn lab" aria-label="Imports between layers">
      <div className="head"><span>Imports between layers</span>{count(won, LAYER_GOALS)}</div>
      <div className="pad">
        <p>Layers from the inside out: <b>fees</b> (rules), <b>rentals</b> (what the service does), <b>storage</b> (the database), <b>web</b> and <b>main</b> (the outside world). Switch imports on and off.</p>
        <div className="row" role="group" aria-label="Imports, press again to remove">{IMPORTS.map(([f, t], i) => <button key={`${f}-${t}`} type="button" className="btn mono" aria-pressed={on.includes(i)} onClick={() => toggle(i)}>{f} imports {t}</button>)}</div>
        <p className="lab-says" aria-live="polite">{broken.length ? `Breaks the rule: ${broken.map((k) => `${IMPORTS[k][0]} imports ${IMPORTS[k][1]}`).join("; ")}. An inner part now depends on an outer one.` : "Every arrow points inward. fees can be tested without a database or a server."}</p>
        <Goals items={LAYER_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Code review: mark the lines that need a comment ---------- */
export const REVIEW_LINES = [
  "def rent(user, password, text, stations=[]):",
  "    if users[user] == hashlib.sha256(password.encode()).hexdigest():",
  "        count = int(text)",
  "        stations.append(count)",
  "        for s in all_stations:",
  "            if s in closed_list:",
  "                print('closed', s)",
  "        return 'ok'",
  "    return 'wrong password for ' + user",
] as const;
/** The lines with a real finding, and what it is. Line numbers start at 1. */
export const FINDINGS: Record<number, string> = {
  1: "A list as default value is shared by every call.",
  2: "Plain sha256 and == for a password: use scrypt with a salt and hmac.compare_digest.",
  3: "int(text) of outside input: no range check, and a crash on bad text.",
  9: "The answer tells a stranger which user names exist.",
};
export const NIT_LINES: Record<number, string> = { 6: "A set would be faster, but only if this loop is hot. Measure first: a small suggestion, not a blocker." };
export function score(marked: readonly number[]) {
  const real = Object.keys(FINDINGS).map(Number);
  return { found: marked.filter((l) => real.includes(l)).length, missed: real.filter((l) => !marked.includes(l)).length, extra: marked.filter((l) => !real.includes(l) && !(l in NIT_LINES)).length };
}
const REVIEW_GOALS = [["one", "Find one real problem."], ["all", "Find all four."], ["clean", "Find all four without a false alarm."]] as const;
export function ReviewLabPy() {
  const [marked, setMarked] = useState<number[]>([]);
  const [shown, setShown] = useState(false);
  const [won, setWon] = useState(new Set<string>());
  const s = score(marked);
  const toggle = (l: number) => { setMarked(marked.includes(l) ? marked.filter((x) => x !== l) : [...marked, l]); setShown(false); };
  const show = () => { setShown(true); setWon((w) => add(w, [s.found > 0 && "one", s.missed === 0 && "all", s.missed === 0 && s.extra === 0 && "clean"])); };
  return (
    <section className="box turn lab" aria-label="Review a change">
      <div className="head"><span>Review a change</span>{count(won, REVIEW_GOALS)}</div>
      <div className="pad">
        <p>Mark each line that needs a comment, then compare with the reviewer.</p>
        <div role="group" aria-label="Lines of the change, press to mark">
          {REVIEW_LINES.map((t, i) => (
            <button key={t} type="button" className="btn mono" style={{ display: "block", width: "100%", textAlign: "left", whiteSpace: "pre-wrap" }} aria-pressed={marked.includes(i + 1)} onClick={() => toggle(i + 1)}>{`${i + 1}  ${t}`}</button>
          ))}
        </div>
        <div className="row"><button type="button" className="btn" onClick={show}>Compare with the reviewer</button></div>
        <div aria-live="polite">{shown && (
          <>
            <p className="lab-says">Found {s.found} of 4. Missed {s.missed}. False alarms {s.extra}.</p>
            <ul>{Object.entries({ ...FINDINGS, ...NIT_LINES }).map(([l, t]) => <li key={l}>Line {l}: {t}</li>)}</ul>
          </>
        )}</div>
        <Goals items={REVIEW_GOALS} won={won} />
      </div>
    </section>
  );
}
