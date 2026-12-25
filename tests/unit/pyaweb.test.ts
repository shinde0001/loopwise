import { expect, it } from "vitest";
import { limitRun, loopCode, loopStart, loopTurn, coresRun, RACE_START, raceStep, TL_MODES, TL_STATIONS, TL_WAIT, timeline, timelineCode, CALL_CASES, callCode, callOutcome, CATCHES, HANDLER_STEPS, handlerRun, HTTP_BIKES, HTTP_METHODS, HTTP_PATHS, REASONS, REST_ACTS, REST_START, restStep, stationAnswer } from "@/components/lesson/pyaweb";
import { runner } from "@/lib/runner";

const python = (code: string) => runner.run({ language: "python", stdin: "", code });
const serve = (handler: string) => `import http.client
import threading
from http.server import BaseHTTPRequestHandler, HTTPServer
from urllib.error import HTTPError
from urllib.request import Request, urlopen


class H(BaseHTTPRequestHandler):
${handler}

    def log_message(self, *args):
        pass


server = HTTPServer(("127.0.0.1", 0), H)
threading.Thread(target=server.serve_forever, daemon=True).start()
base = f"http://127.0.0.1:{server.server_port}"
`;

it("the request lab answers like a real Python station service", async () => {
  const handler = `    def answer(self):
        bikes = ${JSON.stringify(HTTP_BIKES)}
        parts = [p for p in self.path.split("/") if p]
        if not parts or parts[0] != "stations" or len(parts) > 3 or (len(parts) == 3 and parts[2] != "hire"):
            return 404, "no such path"
        if len(parts) == 1:
            return (200, ", ".join(bikes)) if self.command == "GET" else (405, "use GET here")
        name = parts[1]
        if name not in bikes:
            return 404, "no such station"
        if len(parts) == 2:
            return (200, f"{name}: {bikes[name]} bikes") if self.command == "GET" else (405, "use GET here")
        return (200, f"one bike hired at {name}") if self.command == "POST" else (405, "use POST here")

    def reply(self):
        code, text = self.answer()
        body = text.encode()
        self.send_response(code)
        self.send_header("Content-Type", "text/plain")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    do_GET = do_POST = do_DELETE = reply`;
  const all = HTTP_METHODS.flatMap((m) => HTTP_PATHS.map((p) => [m, p] as const));
  const code = serve(handler) + all.map(([m, p]) => `try:
    r = urlopen(Request(base + "${p}", method="${m}"${m === "GET" ? "" : ', data=b""'}))
except HTTPError as e:
    r = e
print(r.status, r.reason, r.headers["Content-Length"], r.read().decode())`).join("\n");
  const real = await python(code);
  expect(real.stdout).toBe(all.map(([m, p]) => { const a = stationAnswer(m, p); return `${a.code} ${REASONS[a.code]} ${new TextEncoder().encode(a.body).length} ${a.body}\n`; }).join(""));
}, 30_000);

it("the handler lab shows what urlopen makes of each order", async () => {
  const orders: number[][] = [[]];
  for (let n = 0; n < 4; n++) for (const o of [...orders]) for (let i = 0; i < 4; i++) if (!o.includes(i) && o.length === n) orders.push([...o, i]);
  const handler = `    def do_GET(self):
        for step in self.path.strip("/").split("-"):
${HANDLER_STEPS.map((s, i) => `            if step == "${i}":\n                self.${s}`).join("\n")}`;
  const code = serve(handler) + `for path in ${JSON.stringify(orders.map((o) => "/" + o.join("-")))}:
    try:
        with urlopen(base + path) as r:
            print(r.status, r.read().decode())
    except http.client.RemoteDisconnected:
        print("RemoteDisconnected")
    except http.client.BadStatusLine:
        print("BadStatusLine")`;
  const real = await python(code);
  expect(real.stdout).toBe(orders.map((o) => handlerRun(o).client + "\n").join(""));
}, 30_000);

it("the REST lab keeps bookings like a real Python service", async () => {
  const handler = `    def read_json(self):
        return json.loads(self.rfile.read(int(self.headers["Content-Length"])))

    def answer(self, code, data=None):
        self.send_response(code)
        self.end_headers()
        if data is not None:
            self.wfile.write(json.dumps(data).encode())

    def do_GET(self):
        if self.path == "/bookings":
            return self.answer(200, [{"number": n, "station": s} for n, s in sorted(bookings.items())])
        if 1 not in bookings:
            return self.answer(404, {"error": "no such booking"})
        self.answer(200, {"number": 1, "station": bookings[1]})

    def do_POST(self):
        global next_number
        try:
            station = self.read_json()["station"]
        except json.JSONDecodeError:
            return self.answer(400, {"error": "bad JSON"})
        bookings[next_number] = station
        self.answer(201, {"number": next_number, "station": station})
        next_number += 1

    def do_PUT(self):
        if 1 not in bookings:
            return self.answer(404, {"error": "no such booking"})
        bookings[1] = self.read_json()["station"]
        self.answer(200, {"number": 1, "station": bookings[1]})

    def do_DELETE(self):
        if 1 not in bookings:
            return self.answer(404, {"error": "no such booking"})
        del bookings[1]
        self.answer(204)`;
  const acts = [0, 1, 1, 2, 3, 4, 4, 0, 5, 5, 3, 4, 0, 1, 0];
  const code = "import json\nbookings = {1: \"Museum\"}\nnext_number = 2\n" + serve(handler) + acts.map((i) => { const a = REST_ACTS[i]; return `try:
    r = urlopen(Request(base + "${a.path}", method="${a.method}"${a.body ? `, data=${JSON.stringify(a.body)}.encode()` : ""}))
except HTTPError as e:
    r = e
print(r.status, r.read().decode())`; }).join("\n");
  const real = await python(code);
  let s = REST_START;
  expect(real.stdout).toBe(acts.map((i) => { const r = restStep(s, i); s = r.state; return `${r.code} ${r.body}\n`; }).join(""));
}, 30_000);

it("the calling lab shows what urlopen really raises", async () => {
  const subsets = Array.from({ length: 16 }, (_, m) => CATCHES.filter((_, i) => m & (1 << i)));
  const head = `import json
import socket
import threading
import time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.error import HTTPError, URLError
from urllib.request import urlopen


class H(BaseHTTPRequestHandler):
    def do_GET(self):
        try:
            if self.path == "/slow":
                time.sleep(0.4)
            code, text = {"/forecast": (200, '{"rain": [0, 2, 5]}'), "/busy": (503, "{}"), "/broken": (200, "rain: lots"), "/slow": (200, '{"rain": [3]}')}.get(self.path, (404, "{}"))
            self.send_response(code)
            self.end_headers()
            self.wfile.write(text.encode())
        except OSError:
            pass

    def log_message(self, *args):
        pass


server = ThreadingHTTPServer(("127.0.0.1", 0), H)
threading.Thread(target=server.serve_forever, daemon=True).start()
spare = socket.socket()
spare.bind(("127.0.0.1", 0))
down = f"http://127.0.0.1:{spare.getsockname()[1]}"
spare.close()
`;
  const runs = [[...CALL_CASES.filter((c) => c !== "slow").flatMap((c) => subsets.map((k) => [c, k, true] as const))], [...subsets.map((k) => ["slow", k, true] as const), ["slow", [], false] as const, ["slow", [...CATCHES], false] as const]];
  for (const cases of runs) {
    const code = head + cases.map(([c, k, t], i) => `${callCode(k, t).replace("def ask", `def ask${i}`)}\ntry:\n    print(ask${i}(${c === "down" ? "down" : `f"http://127.0.0.1:{server.server_port}/${c}"`}))\nexcept Exception as e:\n    print(f"{type(e).__name__}: {e}")`).join("\n");
    const real = await python(code);
    expect(real.stdout).toBe(cases.map(([c, k, t]) => callOutcome(c, k, t).text + "\n").join(""));
  }
}, 60_000);

it("the time line lab matches real threads", async () => {
  const head = "import time\nfrom threading import Thread\nanswers = {}\n\n\ndef ask(s):\n    time.sleep(0.1)\n    answers[s] = 1\n\n\n";
  for (const mode of TL_MODES) {
    const code = head + `start = time.monotonic()\n` + timelineCode(3, mode, mode === "start all, then join all") + `\nticks = (time.monotonic() - start) / 0.1\nprint(ticks >= ${timeline(3, mode).total / TL_WAIT} and ticks < ${timeline(3, mode).total / TL_WAIT + 0.9})`;
    const real = await python(code.replace(`# waits ${TL_WAIT} ticks`, ""));
    const t = timeline(3, mode);
    expect(real.stdout).toBe((mode === "start all, then join all" ? `${JSON.stringify(t.early)}\n` : "") + `${JSON.stringify(TL_STATIONS.slice(0, 3)).replace(/"/g, "'").replace(/,/g, ", ")}\nTrue\n`);
  }
}, 30_000);

it("the race lab: without a lock both can hire, with a lock never", () => {
  const run = (order: (0 | 1)[], locked: boolean) => order.reduce((s, d) => raceStep(s, d, locked), RACE_START);
  expect(run([0, 1, 0, 1], false)).toMatchObject({ bikes: -1, hired: 2 });
  expect(run([0, 0, 1, 1], false)).toMatchObject({ bikes: 0, hired: 1, at: [2, 2] });
  const all = (n: number): (0 | 1)[][] => n === 0 ? [[]] : all(n - 1).flatMap((o) => [[...o, 0], [...o, 1]] as (0 | 1)[][]);
  for (const order of all(10)) {
    const s = run(order, true);
    expect(s.hired).toBeLessThanOrEqual(1);
    expect(s.bikes).toBeGreaterThanOrEqual(0);
  }
  expect(run([0, 1], true).waited).toBe(true);
  expect(run([0, 0, 0, 0, 1, 1, 1, 1], true)).toMatchObject({ bikes: 0, hired: 1, at: [4, 4], holder: null });
});

it("the processes lab follows its rules", () => {
  expect(coresRun("calculating", "4 threads", 6).total).toBe(coresRun("calculating", "one after another", 6).total);
  expect(coresRun("waiting", "4 threads", 6).total).toBe(6);
  expect(coresRun("calculating", "4 processes", 6).total * 2).toBeLessThan(24);
  expect(coresRun("calculating", "4 processes", 1).total).toBeGreaterThanOrEqual(coresRun("calculating", "one after another", 1).total);
});

it("the event loop lab prints what asyncio prints", async () => {
  const cases = [1, 2, 3].flatMap((a) => [1, 2, 3].flatMap((b) => [false, true].map((blocking) => ({ counts: [a, b], blocking }))));
  const code = "import asyncio\nimport time\n\n\n" + cases.map(({ counts, blocking }, i) => loopCode(counts, blocking).replace("async def main", `async def main${i}`).replace("async def desk", `async def desk${i}`).replace(/desk\(/g, `desk${i}(`) + `\n\n\nasyncio.run(main${i}())\nprint("|")\n\n\n`).join("");
  const real = await python(code);
  expect(real.stdout).toBe(cases.map(({ counts, blocking }) => {
    let s = loopStart(counts);
    while (s.ready.length) s = loopTurn(s, blocking);
    return s.screen.join("\n") + "\n|\n";
  }).join(""));
});

it("the limit lab: the service's own limit is the fastest safe one", () => {
  expect(limitRun(1)).toMatchObject({ total: 36, refused: 0 });
  expect(limitRun(4)).toMatchObject({ total: 9, refused: 0 });
  expect(limitRun(3)).toMatchObject({ total: 12, refused: 0 });
  expect(limitRun(12).refused).toBe(8);
  for (let l = 1; l <= 12; l++) expect(limitRun(l).rows.length).toBe(12);
});
