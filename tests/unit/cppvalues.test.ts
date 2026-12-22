import { describe, expect, it } from "vitest";
import { AUTOS, coutDouble, fit, GIVEN, join, KINDS, readNumberCpp, show, SIDES, THINGS, TYPES, USES } from "@/components/lesson/cppvalues";
import { runner } from "@/lib/runner";

const run = (body: string) => runner.run({ language: "cpp", stdin: "", code: `#include <iomanip>\n#include <iostream>\n#include <string>\n#include <type_traits>\nint main() {\n${body}\n}\n` });
/** Every case runs in its own block and ends with @, so one program can answer many questions. */
const each = async (bodies: string[]) => {
  const r = await run(bodies.map((b) => `{\n${b}\nstd::cout << std::noboolalpha << "@";\n}`).join("\n"));
  expect(r.status, JSON.stringify(r.diagnostics)).toBe("ok");
  return { out: r.stdout.split("@").slice(0, bodies.length), warnings: r.diagnostics.length };
};

describe("the parts of Storing data behave like real C++", () => {
  it("Type desk: fits, is cut without a warning, or is refused", async () => {
    const all = TYPES.flatMap((type) => GIVEN.map((value) => ({ line: `${type} ride = ${value};\nstd::cout << ride;`, r: fit(type, value) })));
    const good = all.filter((x) => x.r.kind !== "refused"), real = await each(good.map((x) => x.line));
    expect(real.out).toEqual(good.map((x) => x.r.holds));
    expect(real.warnings).toBe(0);
    expect(all.length - good.length).toBe(6);
    for (const x of all.filter((y) => y.r.kind === "refused")) expect((await run(x.line)).status, x.line).toBe("compile_error");
  }, 90_000);

  it("Number lab: the same int, the same double, the same exact value", async () => {
    const texts = ["12", "0", "-7", "1'000'000", "1000000", "999999", "912.5", "0.1", "0.5", "2.0", "0.30", "100.125", "1234567.5", "1000005", "1000015", "999999.5", "0.0001", "0.00001234", "0.000012", "-3.75", "-0.5", "2147483647", "2147483648", "-2147483648", "-2147483649", "3'000'000'000", "19.99", "123456789012345", "00.5", "1'0.5"];
    const seen = texts.map((t) => { const r = readNumberCpp(t); if (r.kind !== "number") throw new Error(t); return r; });
    const doubles = await each(texts.map((t) => `double x = ${t};\nstd::cout << x;`));
    expect(doubles.out).toEqual(seen.map((r) => r.asDouble));
    const exact = await each(texts.map((t) => `double x = ${t};\nstd::cout << std::fixed << std::setprecision(60) << x << std::defaultfloat << std::setprecision(6);`));
    expect(exact.out.map((x) => x.replace(/0+$/, "").replace(/\.$/, ""))).toEqual(seen.map((r) => r.exact));
    const small = texts.filter((_, i) => seen[i].asInt !== null);
    expect((await each(small.map((t) => `int x = ${t};\nstd::cout << x;`))).out).toEqual(seen.flatMap((r) => r.asInt ?? []));
    expect(texts.filter((_, i) => seen[i].asInt === null)).toEqual(["2147483648", "-2147483649", "3'000'000'000", "123456789012345"]);
    expect(texts.filter((_, i) => seen[i].near)).toEqual(["0.1", "0.30", "0.0001", "0.00001234", "0.000012", "19.99"]);
    expect(coutDouble(0.1 + 0.2)).toBe("0.3");
  }, 90_000);

  it("Number lab: what it calls refused is refused", async () => {
    for (const t of ["2,5", "1 000", "1''0", "10'", "1.2.3", "1'.5"]) {
      expect(readNumberCpp(t).kind, t).toBe("refused");
      expect((await run(`double x = ${t};\nstd::cout << x;`)).status, t).toBe("compile_error");
    }
    for (const t of ["", "-", "5.", "010", "abc"]) expect(readNumberCpp(t).kind, t).toBe("none");
  }, 90_000);

  it("Joining lab: joins, adds and refuses the same pairs", async () => {
    for (const a of SIDES) for (const b of SIDES) {
      const r = join(a, b), real = await run(`std::string car = "Car ";\nstd::cout << car.size() << "|" << ${a} + ${b};`);
      if (r.kind === "refused") expect(real.status, `${a} + ${b}`).toBe("compile_error");
      else if (r.kind === "lost") expect(real.status, `${a} + ${b}`).not.toBe("compile_error");
      else if ("value" in r) expect(real.stdout).toBe(`4|${r.value}`);
    }
  }, 90_000);

  it("Character lab: prints the same", async () => {
    const all = THINGS.flatMap((v) => USES.map((u, i) => ({ code: u.code(v), mine: show(v, i) })));
    expect((await each(all.map((x) => x.code))).out).toEqual(all.map((x) => x.mine));
  }, 60_000);

  it("auto takes the types that the game says", async () => {
    const same = (t: string) => `std::is_same_v<decltype(x), ${t}>`;
    await each(AUTOS.map((a) => `int guests = 12;\nstd::string car = "Car 7";\nauto x = ${a.value};\nstatic_assert(${a.type === "none of these" ? KINDS.slice(0, 5).map((k) => `!${same(k)}`).join(" && ") : same(a.type)});\nstd::cout << x << guests << car;`));
  }, 60_000);
});
