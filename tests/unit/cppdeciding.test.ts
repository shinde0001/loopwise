import { expect, it } from "vitest";
import { ask, board, boardCode, carry, gate, gateCode, jump, ORDERS, SIGNS, STOPS, why, type Order, type Stream } from "@/components/lesson/cppdeciding";
import { explainRun } from "@/lib/diagnostics/explain";
import { runner } from "@/lib/runner";

const run = async (body: string) => {
  const r = await runner.run({ language: "cpp", stdin: "", code: `#include <iostream>\n#include <sstream>\n#include <string>\nint main() {\nstd::cout << std::boolalpha;\n${body}\n}\n` });
  expect(r.status, JSON.stringify(r.diagnostics) + r.stderr).toBe("ok");
  return r.stdout;
};

it("compares numbers and text like C++", async () => {
  const numbers = ["9", "10", "-5", "60", "060"], texts = ["9", "10", "Zebra", "apple", "car", "card", "", "Car", "a b"];
  const cases = [...numbers.flatMap((a) => numbers.map((b) => ({ a, b, text: false }))), ...texts.flatMap((a) => texts.map((b) => ({ a, b, text: true })))];
  const real = await run(cases.map(({ a, b, text }) => `{ ${text ? `std::string a = "${a}"; std::string b = "${b}";` : `int a = ${Number(a)}; int b = ${Number(b)};`} ${SIGNS.map((s) => `std::cout << (a ${s} b) << ' ';`).join(" ")} std::cout << "\\n"; }`).join("\n"));
  expect(real).toBe(cases.map((c) => SIGNS.map((s) => `${ask(c.a, s, c.b, c.text)} `).join("") + "\n").join(""));
  expect(why("Zebra", "apple")).toContain("'Z' has the number 90, 'a' has the number 97");
  expect(why("card", "car")).toContain("car ends first");
}, 60_000);

it("shows the same board for every wind, order and form", async () => {
  const winds = [0, 25, 39, 40, 59, 60, 75, 79, 80, 95];
  const forms = [[false, false], [false, true], [true, false], [true, true]] as const;
  const real = await run(forms.flatMap(([weak, apart]) => winds.map((w) => `{ int wind = ${w};\n${boardCode(weak, apart)}\nstd::cout << "@"; }`)).join("\n"));
  expect(real).toBe(forms.flatMap(([weak, apart]) => winds.map((w) => board(w, weak, apart).screen.map((x) => x + "\n").join("") + "@")).join(""));
}, 60_000);

it("asks the same sides of && and ||", async () => {
  const cases = [20, 60, 61, 90].flatMap((wind) => [true, false].flatMap((closed) => (["&&", "||"] as const).flatMap((join) => [true, false].map((not) => ({ wind, closed, join, not })))));
  // Reading the door goes through a small function that writes a mark, so we see whether it was asked.
  const real = await run(cases.map((c) => `{ int wind = ${c.wind}; auto door = [] { std::cout << "asked "; return ${c.closed}; }; bool r = ${gateCode(c).replace("doorClosed", "door()")}; std::cout << r << "\\n"; }`).join("\n"));
  expect(real).toBe(cases.map((c) => { const g = gate(c); return `${g.right === null ? "" : "asked "}${g.answer}\n`; }).join(""));
}, 60_000);

it("runs from the case to the next break", async () => {
  const sets = Array.from({ length: 8 }, (_, i) => [!!(i & 1), !!(i & 2), !!(i & 4)]);
  const cases = sets.flatMap((b) => [1, 2, 3, 7].map((n) => ({ b, n })));
  const real = await run(cases.map(({ b, n }) => `{ int station = ${n}; switch (station) { ${STOPS.map((s, i) => `${s.label} std::cout << "${s.say}\\n"; ${i < 3 ? (b[i] ? "break;" : "[[fallthrough]];") : ""}`).join(" ")} } std::cout << "@"; }`).join("\n"));
  expect(real).toBe(cases.map(({ b, n }) => jump(n, b).map((i) => STOPS[i].say + "\n").join("") + "@").join(""));
}, 60_000);

it("std::cin reads, fails and recovers in the same way", async () => {
  const lines = ["strong", "70", " 70 ", "70km", "3.7", "-5", "- 5", "+8", "+", "1,000", "0x10", "007", "", "   ", "99999999999", "-99999999999", "2147483647", "5 6", "a b"];
  const plans: Order[][] = [["read", "read", "read"], ["read", "ignore", "read"], ["read", "clear", "read"], ["read", "clear", "ignore", "read"], ["ignore", "read", "read", "read", "clear", "read"], ["ignore", "ignore", "ignore", "read", "clear", "ignore", "read"]];
  const cases = lines.flatMap((l) => plans.map((p) => ({ l, p })));
  const real = await run(cases.map(({ l, p }) => `{ std::istringstream in("${l}\\n45\\n"); int n = -1; ${p.map((o) => `${ORDERS[o].replaceAll("std::cin", "in")} std::cout << n << !in.fail() << ' ';`).join(" ")} in.clear(); std::string rest, x; while (std::getline(in, x, '#')) rest += x; std::cout << '[' << rest << "]@"; }`).join("\n"));
  const mine = cases.map(({ l, p }) => {
    let s: Stream = { n: -1, ok: true, waiting: `${l}\n45\n` };
    const seen = p.map((o) => { s = carry(s, o); return `${s.n}${s.ok} `; }).join("");
    return `${seen}[${s.waiting}]`;
  });
  expect(real.split("@").slice(0, -1)).toEqual(mine);
}, 60_000);

it.each([
  ["print-comparison", "int wind = 70; std::cout << wind > 60;"], ["print-comparison", "int wind = 70; std::cout << wind == 60;"],
  ["comparison-form", "int a = 1; std::cout << (a => 2);"], ["comparison-form", "int a = 1; std::cout << (a > = 2);"], ["comparison-form", "int a = 1; std::cout << (a > 0 && < 2);"],
  ["missing-paren", "int w = 10; if w > 60 { w = 0; }"], ["ternary-form", "int c = 1; switch (c) { case 1; c = 2; break; }"],
])("explains %s", async (mistake, body) => {
  const found = explainRun(await runner.run({ language: "cpp", stdin: "", code: `#include <iostream>\nint main() {\n${body}\n}\n` }));
  expect(found[0]?.mistake, JSON.stringify(found)).toBe(mistake);
}, 60_000);
