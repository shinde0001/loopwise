"use client";
import { useState } from "react";
import { count, Goals } from "./start";

/* Interactive parts for the Python Advanced modules "Web services" and "Work at the same time". The rules are exported, so they can be tested against real Python. */

const add = (won: Set<string>, ids: readonly (string | false)[]) => new Set([...won, ...ids.filter((x): x is string => !!x)]);
const bytes = (s: string) => new TextEncoder().encode(s).length;
const Out = ({ text, label }: { text: string; label: string }) => (
  <pre className="out" style={{ overflowX: "auto", whiteSpace: "pre-wrap" }} tabIndex={0} aria-label={label}>{text}</pre>
);

/* ---------- how-http-works: build a request, read the response ---------- */
export const HTTP_METHODS = ["GET", "POST", "DELETE"] as const;
export const HTTP_PATHS = ["/stations", "/stations/Harbour", "/stations/Park", "/stations/Atlantis", "/stations/Harbour/hire", "/"] as const;
export type HttpMethod = (typeof HTTP_METHODS)[number];
export const REASONS: Record<number, string> = { 200: "OK", 201: "Created", 204: "No Content", 400: "Bad Request", 401: "Unauthorized", 404: "Not Found", 405: "Method Not Allowed", 409: "Conflict" };
export const HTTP_BIKES: Record<string, number> = { Harbour: 7, Park: 4, "Old Mill": 0 };
/** The station service of the lab: reading with GET, hiring with POST, nothing else. */
export function stationAnswer(method: string, path: string): { code: number; body: string } {
  const parts = path.split("/").filter(Boolean);
  if (parts[0] !== "stations" || parts.length > 3 || (parts.length === 3 && parts[2] !== "hire")) return { code: 404, body: "no such path" };
  if (parts.length === 1) return method === "GET" ? { code: 200, body: Object.keys(HTTP_BIKES).join(", ") } : { code: 405, body: "use GET here" };
  const name = parts[1];
  if (!(name in HTTP_BIKES)) return { code: 404, body: "no such station" };
  if (parts.length === 2) return method === "GET" ? { code: 200, body: `${name}: ${HTTP_BIKES[name]} bikes` } : { code: 405, body: "use GET here" };
  return method === "POST" ? { code: 200, body: `one bike hired at ${name}` } : { code: 405, body: "use POST here" };
}
export const requestText = (method: string, path: string) => `${method} ${path} HTTP/1.1\nHost: bikes.example${method === "GET" ? "" : "\nContent-Length: 0"}\n`;
export function responseText(method: string, path: string) {
  const a = stationAnswer(method, path);
  return `HTTP/1.1 ${a.code} ${REASONS[a.code]}\nContent-Type: text/plain\nContent-Length: ${bytes(a.body)}\n\n${a.body}`;
}
const HTTP_GOALS = [["bikes", "Get the number of bikes at one station."], ["missing", "Get a 404 Not Found."], ["method", "Get a 405: the right path with the wrong method."], ["hire", "Hire a bike."]] as const;
export function HttpLabPy() {
  const [method, setMethod] = useState<HttpMethod>("GET");
  const [path, setPath] = useState<string>("/stations");
  const [sent, setSent] = useState(false);
  const [won, setWon] = useState(new Set<string>());
  const send = () => {
    const a = stationAnswer(method, path);
    setSent(true);
    setWon((w) => add(w, [a.code === 200 && a.body.endsWith("bikes") && "bikes", a.code === 404 && "missing", a.code === 405 && "method", a.body.startsWith("one bike") && "hire"]));
  };
  const a = stationAnswer(method, path);
  return (
    <section className="box turn lab" aria-label="Request lab">
      <div className="head"><span>Request lab</span>{count(won, HTTP_GOALS)}</div>
      <div className="pad">
        <div className="row">
          <label>Method <select className="mono" value={method} onChange={(e) => { setMethod(e.target.value as HttpMethod); setSent(false); }}>{HTTP_METHODS.map((m) => <option key={m}>{m}</option>)}</select></label>
          <label>Path <select className="mono" value={path} onChange={(e) => { setPath(e.target.value); setSent(false); }}>{HTTP_PATHS.map((p) => <option key={p}>{p}</option>)}</select></label>
          <button type="button" className="btn" onClick={send}>Send</button>
        </div>
        <Out label="The request" text={requestText(method, path)} />
        <Out label="The response" text={sent ? responseText(method, path) : "(not sent yet)"} />
        <p className="lab-says" aria-live="polite">{sent ? <>The server answered <b>{a.code} {REASONS[a.code]}</b>: {a.code < 300 ? "it worked." : "the client made a mistake."}</> : "Choose a method and a path, then press Send."}</p>
        <Goals items={HTTP_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- first-server: the four calls of a handler, in your order ---------- */
export const HANDLER_STEPS = ["send_response(200)", "send_header(\"Content-Type\", \"text/plain\")", "end_headers()", "wfile.write(b\"Park: 4 bikes\")"] as const;
/** The calls of BaseHTTPRequestHandler: the first three collect lines in a buffer, end_headers sends it, write sends at once. Returns what travels, and what urlopen makes of it. */
export function handlerRun(order: readonly number[]) {
  let buffer = "", sent = "";
  for (const i of order) {
    if (i === 0) buffer += "HTTP/1.0 200 OK\nServer: BaseHTTP/0.6 Python/3.10\nDate: (the time now)\n";
    if (i === 1) buffer += "Content-Type: text/plain\n";
    if (i === 2) { sent += buffer + "\n"; buffer = ""; }
    if (i === 3) sent += "Park: 4 bikes";
  }
  const client = sent === "" || sent.startsWith("\n") ? "RemoteDisconnected" : !sent.startsWith("HTTP/") ? "BadStatusLine" : `200 ${sent.split("\n\n").slice(1).join("\n\n")}`;
  return { sent, client };
}
const HANDLER_GOALS = [["right", "Send a response that the client reads as 200 Park: 4 bikes."], ["early", "Write the body too early, and break the response."], ["lost", "Let the status line never leave the server."], ["empty", "Send a 200 with an empty body."]] as const;
export function HandlerLabPy() {
  const [order, setOrder] = useState<number[]>([]);
  const [won, setWon] = useState(new Set<string>());
  const r = handlerRun(order);
  const press = (i: number) => {
    const next = [...order, i], x = handlerRun(next);
    setOrder(next);
    setWon((w) => add(w, [x.client === "200 Park: 4 bikes" && "right", x.client === "BadStatusLine" && next.includes(0) && next.indexOf(3) < next.indexOf(2) && "early", next.includes(0) && next.includes(3) && !next.includes(2) && "lost", x.client === "200 " && "empty"]));
  };
  const what = r.client === "RemoteDisconnected" ? "No status line arrived before the end. urlopen raises RemoteDisconnected." : r.client === "BadStatusLine" ? "The first line is not a status line. urlopen raises BadStatusLine." : <>urlopen reads status <b>200</b> and the body <b>{r.client.slice(4) ? `"${r.client.slice(4)}"` : "(empty)"}</b>.</>;
  return (
    <section className="box turn lab" aria-label="Handler lab">
      <div className="head"><span>Handler lab</span>{count(won, HANDLER_GOALS)}</div>
      <div className="pad">
        <p>Press the calls in the order that <code>do_GET</code> makes them. Each one can be used once.</p>
        <div className="row">
          {HANDLER_STEPS.map((s, i) => <button key={s} type="button" className="btn mono" disabled={order.includes(i)} onClick={() => press(i)}>self.{s}</button>)}
          <button type="button" className="btn" onClick={() => setOrder([])}>Start again</button>
        </div>
        <Out label="Your do_GET" text={"def do_GET(self):\n" + (order.length ? order.map((i) => `    self.${HANDLER_STEPS[i]}`).join("\n") : "    pass")} />
        <Out label="What travels to the client" text={r.sent || "(nothing)"} />
        <p className="lab-says" aria-live="polite">{order.length ? what : "Press the first call."}</p>
        <Goals items={HANDLER_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- rest-apis: resources and verbs, with a memory ---------- */
export const REST_ACTS = [
  { method: "GET", path: "/bookings", body: "" },
  { method: "POST", path: "/bookings", body: '{"station": "Park"}' },
  { method: "POST", path: "/bookings", body: "{station: Park}" },
  { method: "GET", path: "/bookings/1", body: "" },
  { method: "PUT", path: "/bookings/1", body: '{"station": "Harbour"}' },
  { method: "DELETE", path: "/bookings/1", body: "" },
] as const;
export interface RestState { bookings: [number, string][]; next: number }
export const REST_START: RestState = { bookings: [[1, "Museum"]], next: 2 };
const one = (n: number, s: string) => `{"number": ${n}, "station": "${s}"}`;
/** The booking service of the lab. Bodies are written as Python's json.dumps writes them. */
export function restStep(s: RestState, act: number): { state: RestState; code: number; body: string } {
  const has = s.bookings.find(([n]) => n === 1);
  if (act === 0) return { state: s, code: 200, body: `[${s.bookings.map(([n, st]) => one(n, st)).join(", ")}]` };
  if (act === 1) return { state: { bookings: [...s.bookings, [s.next, "Park"]], next: s.next + 1 }, code: 201, body: one(s.next, "Park") };
  if (act === 2) return { state: s, code: 400, body: '{"error": "bad JSON"}' };
  if (!has) return { state: s, code: 404, body: '{"error": "no such booking"}' };
  if (act === 3) return { state: s, code: 200, body: one(1, has[1]) };
  if (act === 4) return { state: { ...s, bookings: s.bookings.map(([n, st]) => [n, n === 1 ? "Harbour" : st]) }, code: 200, body: one(1, "Harbour") };
  return { state: { ...s, bookings: s.bookings.filter(([n]) => n !== 1) }, code: 204, body: "" };
}
const REST_GOALS = [["post", "Send the same POST twice, and get two bookings."], ["put", "Send the same PUT twice. Does anything change the second time?"], ["delete", "Delete booking 1 twice: 204, then 404."], ["bad", "Get a 400 Bad Request."]] as const;
export function RestLabPy() {
  const [s, setS] = useState<RestState>(REST_START);
  const [log, setLog] = useState<{ act: number; code: number; body: string }[]>([]);
  const [won, setWon] = useState(new Set<string>());
  const press = (act: number) => {
    const r = restStep(s, act), last = log.at(-1);
    setS(r.state);
    setLog((l) => [...l, { act, code: r.code, body: r.body }].slice(-6));
    setWon((w) => add(w, [act === 1 && last?.act === 1 && "post", act === 4 && last?.act === 4 && last.code === 200 && r.code === 200 && "put", act === 5 && last?.act === 5 && last.code === 204 && r.code === 404 && "delete", r.code === 400 && "bad"]));
  };
  return (
    <section className="box turn lab" aria-label="REST lab">
      <div className="head"><span>REST lab</span>{count(won, REST_GOALS)}</div>
      <div className="pad">
        <div className="row">
          {REST_ACTS.map((a, i) => <button key={i} type="button" className="btn mono" onClick={() => press(i)}>{a.method} {a.path}{a.body && ` ${a.body}`}</button>)}
          <button type="button" className="btn" onClick={() => { setS(REST_START); setLog([]); }}>Start again</button>
        </div>
        <Out label="Requests and responses" text={log.length ? log.map((l) => `${REST_ACTS[l.act].method} ${REST_ACTS[l.act].path}  →  ${l.code} ${REASONS[l.code]}${l.body && `  ${l.body}`}`).join("\n") : "(no request yet)"} />
        <p className="lab-says" aria-live="polite">The server holds <b>{s.bookings.length}</b> booking{s.bookings.length === 1 ? "" : "s"}: {s.bookings.map(([n, st]) => `${n} at ${st}`).join(", ") || "none"}.</p>
        <Goals items={REST_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- calling-apis: what goes wrong, and which except catches it ---------- */
export const CALL_CASES = ["forecast", "missing", "busy", "broken", "down", "slow"] as const;
export type CallCase = (typeof CALL_CASES)[number];
export const CALL_SAYS: Record<CallCase, string> = { forecast: "answers 200 with JSON", missing: "answers 404", busy: "answers 503", broken: "answers 200, but not with JSON", down: "is not running", slow: "answers after a long time" };
export const CATCHES = ["HTTPError", "TimeoutError", "URLError", "json.JSONDecodeError"] as const;
export const CALL_SAY: Record<(typeof CATCHES)[number], string> = { HTTPError: 'f"the service said {error.code}"', TimeoutError: '"too slow"', URLError: '"no answer"', "json.JSONDecodeError": '"not JSON"' };
/** What ask(url) returns, or the error that stops the program. HTTPError is a kind of URLError; TimeoutError is not. */
export function callOutcome(c: CallCase, catches: readonly string[], timeout: boolean): { stops: boolean; text: string } {
  const caught = (kinds: string[], text: string, crash: string) => {
    const k = CATCHES.find((x) => catches.includes(x) && kinds.includes(x));
    return k ? { stops: false, text: k === "HTTPError" ? text : JSON.parse(CALL_SAY[k]) as string } : { stops: true, text: crash };
  };
  if (c === "forecast") return { stops: false, text: "rain: 5" };
  if (c === "slow" && !timeout) return { stops: false, text: "rain: 3" };
  if (c === "missing") return caught(["HTTPError", "URLError"], "the service said 404", "HTTPError: HTTP Error 404: Not Found");
  if (c === "busy") return caught(["HTTPError", "URLError"], "the service said 503", "HTTPError: HTTP Error 503: Service Unavailable");
  if (c === "broken") return caught(["json.JSONDecodeError"], "", "JSONDecodeError: Expecting value: line 1 column 1 (char 0)");
  if (c === "down") return caught(["URLError"], "", "URLError: <urlopen error [Errno 111] Connection refused>");
  return caught(["TimeoutError"], "", "TimeoutError: timed out");
}
export const callCode = (catches: readonly string[], timeout: boolean) => [
  "def ask(url):", "    try:", `        with urlopen(url${timeout ? ", timeout=0.2" : ""}) as response:`, "            return f\"rain: {max(json.loads(response.read())['rain'])}\"",
  ...CATCHES.filter((k) => catches.includes(k)).flatMap((k) => [`    except ${k}${k === "HTTPError" ? " as error" : ""}:`, `        return ${CALL_SAY[k]}`]),
  ...(catches.length ? [] : ["    finally:", "        pass"]),
].join("\n");
const CALL_GOALS = [["crash", "Let a 404 stop the whole program."], ["wrong", "Catch a 404 with the wrong except, and get a wrong message."], ["wait", "Ask the slow service without a timeout."], ["all", "Survive all six cases with one ask function."]] as const;
export function CallLabPy() {
  const [c, setC] = useState<CallCase>("forecast");
  const [catches, setCatches] = useState<string[]>([]);
  const [timeout, setTimeoutOn] = useState(true);
  const [won, setWon] = useState(new Set<string>());
  const check = (cc: CallCase, k: string[], t: boolean) => {
    const r = callOutcome(cc, k, t);
    setWon((w) => add(w, [cc === "missing" && r.stops && "crash", cc === "missing" && r.text === "no answer" && "wrong", cc === "slow" && !t && "wait", t && CALL_CASES.every((x) => !callOutcome(x, k, t).stops) && "all"]));
  };
  const toggle = (k: string) => { const next = catches.includes(k) ? catches.filter((x) => x !== k) : [...catches, k]; setCatches(next); check(c, next, timeout); };
  const r = callOutcome(c, catches, timeout);
  return (
    <section className="box turn lab" aria-label="Calling lab">
      <div className="head"><span>Calling lab</span>{count(won, CALL_GOALS)}</div>
      <div className="pad">
        <div className="row">
          {CALL_CASES.map((x) => <button key={x} type="button" className="btn" aria-pressed={c === x} onClick={() => { setC(x); check(x, catches, timeout); }}>{x}</button>)}
        </div>
        <div className="row">
          {CATCHES.map((k) => <label key={k}><input type="checkbox" checked={catches.includes(k)} onChange={() => toggle(k)} /> except {k}</label>)}
          <label><input type="checkbox" checked={timeout} onChange={(e) => { setTimeoutOn(e.target.checked); check(c, catches, e.target.checked); }} /> timeout=0.2</label>
        </div>
        <Out label="The client" text={callCode(catches, timeout)} />
        <p className="lab-says" aria-live="polite">The weather service {CALL_SAYS[c]}. {r.stops ? <>The program <b>stops</b>: {r.text}</> : <>ask returns <b>{r.text}</b>{c === "slow" && !timeout ? ", after the whole long wait" : ""}.</>}</p>
        <Goals items={CALL_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- threads: a time line of waiting ---------- */
export const TL_STATIONS = ["Harbour", "Museum", "Park", "Square", "Lake"] as const;
export const TL_MODES = ["one after another", "start all, then join all", "start and join in one loop"] as const;
export type TlMode = (typeof TL_MODES)[number];
export const TL_WAIT = 3;
/** Each ask waits TL_WAIT ticks. Returns when each station waits, the total, and what a print before the joins would show. */
export function timeline(n: number, mode: TlMode) {
  const rows = TL_STATIONS.slice(0, n).map((name, i) => ({ name, start: mode === "start all, then join all" ? 0 : i * TL_WAIT }));
  const total = mode === "start all, then join all" ? TL_WAIT : n * TL_WAIT;
  // Without threads there is nothing to join: the print comes after all the work.
  const early = mode === "start all, then join all" ? [] : rows.map((r) => r.name);
  return { rows, total, early };
}
export const timelineCode = (n: number, mode: TlMode, early: boolean) => {
  const names = `stations = [${TL_STATIONS.slice(0, n).map((s) => `"${s}"`).join(", ")}]`;
  if (mode === "one after another") return `${names}\nfor s in stations:\n    ask(s)  # waits ${TL_WAIT} ticks\nprint(sorted(answers))`;
  const loop = mode === "start all, then join all" ? "for w in workers:\n    w.start()\n" + (early ? "print(sorted(answers))\n" : "") + "for w in workers:\n    w.join()" : "for w in workers:\n    w.start()\n    w.join()";
  return `${names}\nworkers = [Thread(target=ask, args=(s,)) for s in stations]\n${loop}\nprint(sorted(answers))`;
};
const TL_GOALS = [["slow", "Make five stations take 15 ticks."], ["fast", "Make five stations take only 3 ticks."], ["trap", "Use threads, and still wait 15 ticks."], ["early", "Print before the joins, and see answers missing."]] as const;
export function TimelineLabPy() {
  const [n, setN] = useState(3);
  const [mode, setMode] = useState<TlMode>("one after another");
  const [early, setEarly] = useState(false);
  const [won, setWon] = useState(new Set<string>());
  const t = timeline(n, mode);
  const change = (nn: number, m: TlMode, e: boolean) => {
    const x = timeline(nn, m);
    setN(nn); setMode(m); setEarly(e);
    setWon((w) => add(w, [x.total === 15 && m === "one after another" && "slow", nn === 5 && x.total === TL_WAIT && "fast", x.total === 15 && m === "start and join in one loop" && "trap", e && m === "start all, then join all" && "early"]));
  };
  const width = Math.max(t.total, TL_WAIT);
  return (
    <section className="box turn lab" aria-label="Thread time line lab">
      <div className="head"><span>Time line lab</span>{count(won, TL_GOALS)}</div>
      <div className="pad">
        <div className="row">
          <label>Stations <select value={n} onChange={(e) => change(Number(e.target.value), mode, early)}>{[1, 2, 3, 4, 5].map((x) => <option key={x}>{x}</option>)}</select></label>
          {TL_MODES.map((m) => <button key={m} type="button" className="btn" aria-pressed={mode === m} onClick={() => change(n, m, early)}>{m}</button>)}
          <label><input type="checkbox" checked={early} disabled={mode !== "start all, then join all"} onChange={(e) => change(n, mode, e.target.checked)} /> print before the joins</label>
        </div>
        <Out label="The program" text={timelineCode(n, mode, early && mode === "start all, then join all")} />
        <Out label="Time line, one character per tick" text={t.rows.map((r) => `${r.name.padEnd(8)} ${".".repeat(r.start)}${"#".repeat(TL_WAIT)}${".".repeat(width - r.start - TL_WAIT)}`).join("\n")} />
        <p className="lab-says" aria-live="polite">All answers after <b>{t.total} ticks</b>.{early && mode === "start all, then join all" ? <> The print before the joins shows <b>[]</b>: no thread has finished yet.</> : null}</p>
        <Goals items={TL_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- locks-and-queues: two desks, one bike, step by step ---------- */
export const RACE_DESKS = ["Hotel", "Tours"] as const;
export const raceLines = (locked: boolean) => locked
  ? ["with lock:", "    if bikes > 0:", "        bikes = bikes - 1", "(lock given back)", "done"]
  : ["if bikes > 0:", "    bikes = bikes - 1", "done"];
export interface RaceState { bikes: number; at: [number, number]; seen: [boolean | null, boolean | null]; holder: number | null; hired: number; waited: boolean }
export const RACE_START: RaceState = { bikes: 1, at: [0, 0], seen: [null, null], holder: null, hired: 0, waited: false };
/** One step of one desk. Without a lock: check, change, done. With a lock: take the lock (or wait), check, change, give it back, done. */
export function raceStep(s: RaceState, desk: 0 | 1, locked: boolean): RaceState {
  const at = [...s.at] as [number, number], seen = [...s.seen] as [boolean | null, boolean | null];
  let { bikes, holder, hired, waited } = s;
  const pc = at[desk], step = locked ? pc : pc + 1; // step 1 = check, 2 = change, 3 = give back
  if (pc >= raceLines(locked).length - 1) return s;
  if (locked && pc === 0) {
    if (holder !== null && holder !== desk) return { ...s, waited: true };
    holder = desk;
  } else if (step === 1) seen[desk] = bikes > 0;
  else if (step === 2) { if (seen[desk]) { bikes -= 1; hired += 1; } }
  else if (step === 3) holder = null;
  at[desk] = step === 1 && !seen[desk] ? (locked ? 3 : 2) : pc + 1;
  return { bikes, at, seen, holder, hired, waited };
}
const RACE_GOALS = [["race", "Without the lock, let both desks hire the one bike."], ["lucky", "Without the lock, get the right end by luck."], ["wait", "With the lock, make one desk wait."], ["safe", "With the lock, finish both desks."]] as const;
export function RaceLabPy() {
  const [locked, setLocked] = useState(false);
  const [s, setS] = useState<RaceState>(RACE_START);
  const [won, setWon] = useState(new Set<string>());
  const end = raceLines(locked).length - 1;
  const press = (desk: 0 | 1) => {
    const n = raceStep(s, desk, locked), finished = n.at.every((a) => a === end);
    setS(n);
    setWon((w) => add(w, [!locked && n.hired === 2 && "race", !locked && finished && n.hired === 1 && "lucky", locked && n.waited && "wait", locked && finished && "safe"]));
  };
  const reset = (l: boolean) => { setLocked(l); setS(RACE_START); };
  const lines = raceLines(locked);
  return (
    <section className="box turn lab" aria-label="Race lab">
      <div className="head"><span>Race lab</span>{count(won, RACE_GOALS)}</div>
      <div className="pad">
        <div className="row">
          <button type="button" className="btn" aria-pressed={!locked} onClick={() => reset(false)}>Without a lock</button>
          <button type="button" className="btn" aria-pressed={locked} onClick={() => reset(true)}>With a lock</button>
        </div>
        <div className="two-places">
          {RACE_DESKS.map((name, d) => (
            <div key={name}>
              <Out label={`Desk ${name}`} text={`${name}:\n` + lines.map((l, i) => `${s.at[d] === i ? "▶ " : "  "}${l}`).join("\n")} />
              <button type="button" className="btn" disabled={s.at[d] === end} onClick={() => press(d as 0 | 1)}>{name}: next step</button>
            </div>
          ))}
        </div>
        <div className="row"><button type="button" className="btn" onClick={() => reset(locked)}>Start again</button></div>
        <p className="lab-says" aria-live="polite">bikes = <b>{s.bikes}</b>, hired: <b>{s.hired}</b>{locked ? <>. The lock is {s.holder === null ? "free" : <>held by <b>{RACE_DESKS[s.holder]}</b></>}.</> : "."}{s.waited && locked && s.holder !== null ? " A desk that asks for a held lock waits." : ""}</p>
        <Goals items={RACE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- processes: which helper for which work ---------- */
export const CORE_WAYS = ["one after another", "4 threads", "4 processes"] as const;
export type CoreWay = (typeof CORE_WAYS)[number];
export type CoreKind = "waiting" | "calculating";
export const CORE_START = 3;
/** A model of a computer with 4 cores and 4 jobs. Threads overlap only while waiting (the GIL); each process first costs CORE_START ticks to start. */
export function coresRun(kind: CoreKind, way: CoreWay, size: number) {
  const jobs = [0, 1, 2, 3];
  const rows = jobs.map((i) => {
    if (way === "one after another") return { start: i * size, ready: i * size };
    if (way === "4 threads") return kind === "waiting" ? { start: 0, ready: 0 } : { start: i * size, ready: 0 };
    return { start: CORE_START, ready: 0 };
  });
  const total = Math.max(...rows.map((r) => r.start + size));
  return { rows, total };
}
const CORE_GOALS = [["threads", "Find the fastest way for jobs that wait."], ["gil", "See threads that do not help at all."], ["procs", "Make four big calculations take less than half the time."], ["small", "Find jobs where processes bring no gain."]] as const;
export function CoresLabPy() {
  const [kind, setKind] = useState<CoreKind>("calculating");
  const [way, setWay] = useState<CoreWay>("one after another");
  const [size, setSize] = useState(6);
  const [won, setWon] = useState(new Set<string>());
  const r = coresRun(kind, way, size);
  const change = (k: CoreKind, w: CoreWay, s: number) => {
    const x = coresRun(k, w, s), alone = coresRun(k, "one after another", s).total, best = Math.min(...CORE_WAYS.map((ww) => coresRun(k, ww, s).total));
    setKind(k); setWay(w); setSize(s);
    setWon((g) => add(g, [k === "waiting" && w === "4 threads" && x.total === best && "threads", k === "calculating" && w === "4 threads" && x.total === alone && "gil", k === "calculating" && w === "4 processes" && x.total * 2 < alone && "procs", w === "4 processes" && x.total >= alone && "small"]));
  };
  const mark = kind === "waiting" ? "~" : "#";
  return (
    <section className="box turn lab" aria-label="Threads or processes lab">
      <div className="head"><span>Threads or processes</span>{count(won, CORE_GOALS)}</div>
      <div className="pad">
        <div className="row">
          <button type="button" className="btn" aria-pressed={kind === "waiting"} onClick={() => change("waiting", way, size)}>Jobs that wait (~)</button>
          <button type="button" className="btn" aria-pressed={kind === "calculating"} onClick={() => change("calculating", way, size)}>Jobs that calculate (#)</button>
          <label>Each job takes <select value={size} onChange={(e) => change(kind, way, Number(e.target.value))}>{[1, 3, 6].map((x) => <option key={x} value={x}>{x} ticks</option>)}</select></label>
        </div>
        <div className="row">{CORE_WAYS.map((w) => <button key={w} type="button" className="btn" aria-pressed={way === w} onClick={() => change(kind, w, size)}>{w}</button>)}</div>
        <Out label="Time line of four jobs, one character per tick" text={r.rows.map((row, i) => `job ${i + 1}  ${way === "4 processes" ? "s".repeat(CORE_START) : ""}${".".repeat(Math.max(0, row.start - (way === "4 processes" ? CORE_START : 0)))}${mark.repeat(size)}`).join("\n") + (way === "4 processes" ? "\n(s = starting the process)" : "")} />
        <p className="lab-says" aria-live="polite">All four jobs are done after <b>{r.total} ticks</b>{way === "4 threads" && kind === "calculating" ? ": the threads take turns, because only one may calculate at a time" : ""}.</p>
        <Goals items={CORE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- async-basics: the event loop, one turn at a time ---------- */
export const LOOP_DESKS = ["Hotel", "Tours"] as const;
export interface LoopState { left: number[]; served: number[]; ready: number[]; done: boolean[]; screen: string[]; running: number | null }
export const loopStart = (counts: number[]): LoopState => ({ left: [...counts], served: counts.map(() => 0), ready: counts.map((_, i) => i), done: counts.map(() => false), screen: [], running: null });
/** One turn of the event loop: the first ready task runs until its next await (or, when it blocks, to its end). */
export function loopTurn(s: LoopState, blocking: boolean): LoopState {
  if (!s.ready.length) return s;
  const [t, ...rest] = s.ready, left = [...s.left], served = [...s.served], done = [...s.done], screen = [...s.screen];
  const ready = [...rest];
  do {
    if (left[t] > 0) { served[t] += 1; left[t] -= 1; screen.push(`${LOOP_DESKS[t]} serves customer ${served[t]}`); }
    else { screen.push(`${LOOP_DESKS[t]} is done`); done[t] = true; break; }
  } while (blocking);
  if (!done[t]) ready.push(t);
  return { left, served, ready, done, screen, running: t };
}
export const loopCode = (counts: number[], blocking: boolean) => `async def desk(name, customers):
    for number in range(1, customers + 1):
        print(name, "serves customer", number)
        ${blocking ? "time.sleep(0)" : "await asyncio.sleep(0)"}
    print(name, "is done")


async def main():
    await asyncio.gather(${LOOP_DESKS.map((d, i) => `desk("${d}", ${counts[i]})`).join(", ")})`;
const LOOP_GOALS = [["turns", "See the two desks take turns."], ["first", "Let one desk finish while the other still serves."], ["block", "Block the loop, so that one desk does all its work first."], ["end", "Run the loop until both desks are done."]] as const;
export function LoopLabPy() {
  const [counts, setCounts] = useState([2, 3]);
  const [blocking, setBlocking] = useState(false);
  const [s, setS] = useState<LoopState>(loopStart([2, 3]));
  const [won, setWon] = useState(new Set<string>());
  const reset = (c: number[], b: boolean) => { setCounts(c); setBlocking(b); setS(loopStart(c)); };
  const turn = () => {
    const n = loopTurn(s, blocking), alt = n.screen.some((l, i) => i > 0 && !l.startsWith(n.screen[i - 1].split(" ")[0]) && !n.screen[i - 1].endsWith("done"));
    setS(n);
    setWon((w) => add(w, [!blocking && alt && "turns", !blocking && n.done.some(Boolean) && !n.done.every(Boolean) && "first", blocking && n.screen.length > 1 && n.running !== null && !!n.screen.at(-2)?.startsWith(LOOP_DESKS[n.running]) && "block", n.done.every(Boolean) && "end"]));
  };
  return (
    <section className="box turn lab" aria-label="Event loop lab">
      <div className="head"><span>Event loop lab</span>{count(won, LOOP_GOALS)}</div>
      <div className="pad">
        <div className="row">
          {LOOP_DESKS.map((d, i) => <label key={d}>{d} customers <select value={counts[i]} onChange={(e) => reset(counts.map((c, j) => (j === i ? Number(e.target.value) : c)), blocking)}>{[1, 2, 3].map((x) => <option key={x}>{x}</option>)}</select></label>)}
          <label><input type="checkbox" checked={blocking} onChange={(e) => reset(counts, e.target.checked)} /> time.sleep(0) instead of await</label>
        </div>
        <Out label="The program" text={loopCode(counts, blocking)} />
        <div className="row">
          <button type="button" className="btn" disabled={!s.ready.length} onClick={turn}>Next turn of the loop</button>
          <button type="button" className="btn" onClick={() => reset(counts, blocking)}>Start again</button>
        </div>
        <Out label="Screen" text={s.screen.join("\n") || "(empty)"} />
        <p className="lab-says" aria-live="polite">{s.running === null ? "Nothing has run yet." : <>Last turn: <b>{LOOP_DESKS[s.running]}</b>.</>} Waiting in line: <b>{s.ready.map((t) => LOOP_DESKS[t]).join(", ") || "nobody"}</b>.</p>
        <Goals items={LOOP_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- async-in-practice: how many at the same time? ---------- */
export const LIMIT_REQUESTS = 12;
export const LIMIT_SERVER = 4;
export const LIMIT_WAIT = 3;
/** A model: a Semaphore lets `limit` requests run. The service serves at most LIMIT_SERVER at once, for LIMIT_WAIT ticks; one more is refused with 503 at once, and its place is free again. */
export function limitRun(limit: number) {
  const rows: { start: number; ok: boolean }[] = [];
  let next = 0, t = 0;
  const running: number[] = []; // end times of accepted requests
  while (next < LIMIT_REQUESTS) {
    for (let i = running.length - 1; i >= 0; i--) if (running[i] <= t) running.splice(i, 1);
    while (next < LIMIT_REQUESTS && running.length < limit) {
      if (running.length < LIMIT_SERVER) { running.push(t + LIMIT_WAIT); rows.push({ start: t, ok: true }); }
      else rows.push({ start: t, ok: false });
      next++;
    }
    if (next < LIMIT_REQUESTS) t = Math.min(...running);
  }
  const total = Math.max(0, ...rows.filter((r) => r.ok).map((r) => r.start + LIMIT_WAIT));
  return { rows, total, refused: rows.filter((r) => !r.ok).length };
}
const LIMIT_GOALS = [["slow", "Ask one at a time, and see how long it takes."], ["refused", "Ask too many at once, and get refused."], ["best", "Get all twelve answers in the shortest time, with no 503."], ["all", "Find a limit that is safe but slower than it needs to be."]] as const;
export function LimitLabPy() {
  const [limit, setLimit] = useState(1);
  const [won, setWon] = useState(new Set<string>());
  const r = limitRun(limit);
  const change = (l: number) => {
    const x = limitRun(l);
    setLimit(l);
    setWon((w) => add(w, [l === 1 && "slow", x.refused > 0 && "refused", x.refused === 0 && l === LIMIT_SERVER && "best", x.refused === 0 && l > 1 && l < LIMIT_SERVER && "all"]));
  };
  const width = Math.max(r.total, 1);
  return (
    <section className="box turn lab" aria-label="Limit lab">
      <div className="head"><span>Limit lab</span>{count(won, LIMIT_GOALS)}</div>
      <div className="pad">
        <p>Twelve questions to the weather office. It answers at most {LIMIT_SERVER} at the same time; one more gets 503 at once.</p>
        <div className="row">
          <label>asyncio.Semaphore( <select className="mono" value={limit} onChange={(e) => change(Number(e.target.value))}>{Array.from({ length: LIMIT_REQUESTS }, (_, i) => i + 1).map((x) => <option key={x}>{x}</option>)}</select> )</label>
        </div>
        <Out label="Time line, one character per tick: # waiting for the answer, x refused" text={r.rows.map((row, i) => `ask ${String(i + 1).padStart(2)}  ${".".repeat(row.start)}${row.ok ? "#".repeat(LIMIT_WAIT) : "x"}`.padEnd(10 + width)).join("\n")} />
        <p className="lab-says" aria-live="polite">Answers: <b>{LIMIT_REQUESTS - r.refused}</b>, refused with 503: <b>{r.refused}</b>, done after <b>{r.total} ticks</b>.</p>
        <Goals items={LIMIT_GOALS} won={won} />
      </div>
    </section>
  );
}
