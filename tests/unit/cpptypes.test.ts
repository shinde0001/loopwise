import { expect, it } from "vitest";
import { BEGINS, cutLine, fillGuest, FINDS, KEYS, LENGTHS, LINE, MAP_OPS, mapStep, MOVES, movePointer, sortTrips, SPOT_START, STATIONS, TRIPS, VALUES, type MapOp, type Move, type Value } from "@/components/lesson/cpptypes";
import { runner } from "@/lib/runner";

const head = "#include <algorithm>\n#include <iostream>\n#include <map>\n#include <stdexcept>\n#include <string>\n#include <vector>\n";
const run = (body: string, before = "") => runner.run({ language: "cpp", stdin: "", code: `${head}${before}\nint main() {\n${body}\nreturn 0;\n}\n` });

it("find and substr cut like the real ones, in every setting", async () => {
  const all = FINDS.flatMap(([code, what]) => BEGINS.flatMap((b) => LENGTHS.map((l) => ({ code, what, b, l }))));
  const real = await run(`std::string line = "${LINE}";\n` + all.map(({ code, b, l }) => `{ std::size_t at = line.find(${code}); (void)at;\ntry { std::cout << line.substr(${b}${l && `, ${l}`}) << "\\n"; } catch (const std::out_of_range&) { std::cout << "STOP\\n"; } }`).join("\n"));
  expect(real.status, real.stderr).toBe("ok");
  expect(real.stdout.split("\n").slice(0, -1)).toEqual(all.map(({ what, b, l }) => cutLine(what, b, l).piece ?? "STOP"));
  expect(cutLine(";", "0", "at").piece).toBe("Mia Berg");
}, 60_000);

it("the braces fill a guest like the real compiler", async () => {
  const lists: Value[][] = [[]];
  for (const l of lists) if (l.length < 3) for (const v of VALUES) if (!l.includes(v)) lists.push([...l, v]);
  expect(lists).toHaveLength(16);
  for (const l of lists) {
    const real = await run(`Guest g{${l.join(", ")}};\nstd::cout << g.name << "|" << g.age << "|" << g.hasTicket;`, "struct Guest { std::string name; int age = 18; bool hasTicket = false; };");
    const { guest } = fillGuest(l);
    if (guest) expect(real.stdout, l.join()).toBe(`${guest.name}|${guest.age}|${Number(guest.hasTicket)}`);
    else expect(real.status, l.join()).toBe("compile_error");
  }
}, 120_000);

it("the trips are sorted like std::sort does it, wherever the rule decides", async () => {
  const all = KEYS.flatMap((k) => (["<", ">"] as const).flatMap((s) => [true, false].map((tie) => ({ k, s, tie }))));
  const real = await run(all.map(({ k, s, tie }) => `{ std::vector<Trip> v = {${TRIPS.map((t) => `{${t.cabin}, ${t.guests}, ${t.minutes}}`).join(", ")}};\nstd::sort(v.begin(), v.end(), [](const Trip& a, const Trip& b) {\n${tie ? `if (a.${k} == b.${k}) { return a.cabin < b.cabin; }` : ""}\nreturn a.${k} ${s} b.${k};\n});\nfor (const Trip& t : v) { std::cout << t.${tie ? "cabin" : k} << " "; }\nstd::cout << "\\n"; }`).join("\n"), "struct Trip { int cabin = 0; int guests = 0; int minutes = 0; };");
  expect(real.stdout.trimEnd().split("\n").map((l) => l.trim())).toEqual(all.map(({ k, s, tie }) => sortTrips(k, s, tie).list.map((t) => t[tie ? "cabin" : k]).join(" ")));
  expect(sortTrips("guests", ">", false).open).toBe(true);
  expect(sortTrips("guests", ">", true).open).toBe(false);
  expect(sortTrips("minutes", "<", false).open).toBe(false);
}, 60_000);

it("every statement changes the map like the real std::map", async () => {
  const code = { add: (k: string) => `m["${k}"] += 3;`, read: (k: string) => `std::cout << m["${k}"];`, contains: (k: string) => `std::cout << m.contains("${k}");`, at: (k: string) => `try { std::cout << m.at("${k}"); } catch (const std::out_of_range&) { std::cout << "STOP"; }` } satisfies Record<MapOp, (k: string) => string>;
  const all = MAP_OPS.flatMap((op) => STATIONS.map((k) => ({ op, k })));
  const real = await run(all.map(({ op, k }) => `{ std::map<std::string, int> m = {{"valley", 5}};\n${code[op](k)}\nfor (const auto& [s, n] : m) { std::cout << " " << s << n; }\nstd::cout << "\\n"; }`).join("\n"));
  expect(real.stdout.trimEnd().split("\n")).toEqual(all.map(({ op, k }) => {
    const r = mapStep({ valley: 5 }, op, k);
    return (r.stopped ? "STOP" : r.shows) + Object.keys(r.entries).sort().map((s) => ` ${s}${r.entries[s]}`).join("");
  }));
}, 60_000);

it("the pointer moves and writes like a real one", async () => {
  const walk: Move[] = ["*p = *p + 1;", "p = &summit;", "*p = 20;", "*p = *p + 1;", "p = nullptr;", "p = &valley;", "*p = 20;"];
  const real = await run(`int valley = ${SPOT_START.valley};\nint summit = ${SPOT_START.summit};\nint* p = &valley;\n` + walk.map((m) => `${m}\nstd::cout << valley << " " << summit << " " << (p == nullptr ? "none" : p == &valley ? "valley" : "summit") << "\\n";`).join("\n"));
  let s = SPOT_START;
  expect(real.stdout.trimEnd().split("\n")).toEqual(walk.map((m) => { s = movePointer(s, m); return `${s.valley} ${s.summit} ${s.p ?? "none"}`; }));
  for (const m of MOVES.slice(3)) {
    expect(movePointer({ ...SPOT_START, p: null }, m).stopped).toBe(true);
    expect((await run(`int* p = nullptr;\n${m}`)).status).toBe("runtime_error");
  }
}, 60_000);
