import { describe, expect, it } from "vitest";
import { BELTS, cellsOf, CHANGES, DOORS, ENDS, letterRun, picture, readNext, RULES, SHEETS_CPP, STARTS, TESTS, windDay, WINDS, WORD } from "@/components/lesson/cpprepeating";
import { runner } from "@/lib/runner";

const print = async (body: string, stdin = "") => {
  const r = await runner.run({ language: "cpp", stdin, code: `#include <iostream>\n#include <string>\nint main() {\n${body}\nreturn 0;\n}` });
  expect(r.status, r.stderr).toBe("ok");
  return r.stdout;
};

it("reads the four inputs like the real loop", async () => {
  for (const { input, zero } of BELTS) {
    let at = 0, total = 0;
    while (readNext(input, at, zero).go) total += Number(input[at++]);
    expect(await print(`int kg = 0; int total = 0; int n = 0;\nwhile (std::cin >> kg${zero ? " && kg != 0" : ""}) { total += kg; n++; }\nstd::cout << n << " " << total;`, input.join(" "))).toBe(`${at} ${total}`);
  }
}, 60_000);

it("goes through the letters like the real loop, in every setting that stays inside", async () => {
  const good = STARTS.flatMap((s) => TESTS.flatMap((t) => CHANGES.map((c) => ({ s, t, c, r: letterRun(s, t, c) })))).filter((x) => x.r.outside === null);
  const body = good.map(({ s, t, c }) => `for (int i = ${s}; ${t}; ${c}) { std::cout << i << word[static_cast<std::size_t>(i)]; }\nstd::cout << "|";`).join("\n");
  expect(await print(`std::string word = "${WORD}";\n${body}`)).toBe(good.map((x) => x.r.seen.map((i) => `${i}${WORD[i] ?? "\0"}`).join("") + "|").join(""));
  expect(letterRun(0, "i < 6", "i--")).toEqual({ seen: [0], outside: -1 });
  expect(letterRun(1, "i <= 6", "i += 2")).toEqual({ seen: [1, 3, 5], outside: null });
  expect(letterRun(5, "i >= 0", "i++")).toEqual({ seen: [5, 6], outside: 7 });
}, 30_000);

it("break and continue give the same sum and count as the real loop", async () => {
  const word = (d: string) => (d === "nothing" ? ";" : `${d};`);
  for (const first of [true, false]) {
    const all = DOORS.flatMap((b) => DOORS.map((s) => ({ b, s })));
    const body = all.map(({ b, s }) => `{ int sum = 0, count = 0; std::size_t at = 0; int w[] = {${WINDS.join(",")}};\nwhile (at < 5) { int wind = w[at++]; ${first ? "count++;" : ""} if (wind < 0) { ${word(b)} } if (wind > 60) { ${word(s)} } sum += wind; ${first ? "" : "count++;"} }\nstd::cout << sum << ":" << count << ":" << at << " "; }`).join("\n");
    expect((await print(body)).trim()).toBe(all.map(({ b, s }) => { const r = windDay(b, s, first); return `${r.sum}:${r.counted}:${r.looked}`; }).join(" "));
  }
}, 30_000);

it("draws every picture like the real loops", async () => {
  const all = ENDS.flatMap((e) => RULES.map((r) => ({ e, r })));
  const body = all.map(({ e, r }) => `for (int row = 1; row <= 5; row++) { for (int seat = 1; seat <= ${e}; seat++) { if (${r}) { std::cout << "#"; } else { std::cout << "."; } } std::cout << "\\n"; }`).join("\n");
  expect(await print(body)).toBe(all.map(({ e, r }) => picture(5, e, r).join("\n") + "\n").join(""));
}, 30_000);

describe("trace tables", () => {
  it("hold what the programs really do", async () => {
    const [cars, days, night] = SHEETS_CPP;
    const flat = (rows: readonly (readonly string[])[]) => cellsOf(rows).map((c) => c.value).join(" ");
    const B = "std::cout << std::boolalpha;\n";
    expect((await print(B + cars.code.replace("while (left > 8) {", 'while (std::cout << left << " " << (left > 8) << " ", left > 8) {').replace("cars++;", 'cars++; std::cout << left << " " << cars << " ";'))).trim()).toBe(flat(cars.rows));
    expect((await print(B + days.code.replace("day < 9; day += 3", 'std::cout << day << " " << (day < 9) << " ", day < 9; day += 3, std::cout << day << " "').replace("sum += day;", 'sum += day; std::cout << sum << " ";'))).trim()).toBe(flat(days.rows));
    expect((await print(B + night.code.replace("if (temp > highest) {", 'std::cout << "true " << temp << " " << (temp > highest) << " ";\nif (temp > highest) {').replace(/\}$/, 'std::cout << highest << " ";\n}\nstd::cout << static_cast<bool>(std::cin);'), night.stdin)).trim()).toBe(flat(night.rows));
  }, 30_000);
});
