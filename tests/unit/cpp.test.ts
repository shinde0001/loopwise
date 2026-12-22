import { expect, it } from "vitest";
import { explainRun } from "@/lib/diagnostics/explain";
import { runner } from "@/lib/runner";

const head = "#include <iostream>\n#include <string>\n#include <vector>\n";
const main = (body: string) => `${head}int main() {\n${body}\n}\n`;

/** Every mistake is made for real, so the rules follow the words of the compiler that is installed. */
it.each([
  ["missing-std", main('cout << "Hi";')], ["missing-std", main("string s;")],
  ["missing-include", "#include <iostream>\nint main() {\nstd::vector<int> v;\n}"],
  ["wrong-arrows", main('std::cout >> "Hi";')], ["wrong-arrows", main("int x = 0;\nstd::cin << x;")],
  ["cannot-print", main("std::vector<int> v = {1};\nstd::cout << v;")],
  ["cannot-print", `${head}struct Trip { int minutes; };\nint main() {\nTrip t{5};\nstd::cout << t;\n}`],
  ["const-change", `${head}void f(const std::string& s) { s += "x"; }\nint main() { f("a"); }`],
  ["types-do-not-fit", main('std::string s = "a";\ns = s + 5;')],
  ["join-plain-text", main('std::string s = "a" + "b";')],
  ["text-as-number", main('int x = "5";')], ["number-as-text", main("std::string s = 5;")],
  ["narrowing", main("int x{2.5};")],
  ["char-quotes", main("std::string s = 'A';")], ["declared-twice", main("int guests = 1;\nint guests = 2;")], ["declared-twice", main('std::string a = "x";\nstd::string a = "y";')],
  ["const-no-value", main("const int limit;")], ["auto-no-value", main("auto x;")], ["declaration-form", main("int guest count = 5;")],
  ["number-form", main("double x = 2,5;")], ["leading-zero", main("int x = 08;")],
  ["text-as-number", main('std::string s = "12";\nint n = s;')], ["modulo-needs-int", main("double w = 7.5;\nstd::cout << w % 2;")],
  ["two-types-in-max", main("std::cout << std::max(3, 2.5);")], ["overflow", main('std::cout << std::stoi("99999999999");')],
  ["missing-semicolon", `${head}struct Trip { int minutes = 0; }\nint main() {}`],
  ["arrow-needed", `${head}struct Trip { int minutes = 0; };\nint main() { Trip t; Trip* p = &t; p.minutes = 3; }`],
  ["missing-initializer", `${head}struct Trip { int minutes; int guests; };\nint main() { Trip t{5}; std::cout << t.guests; }`],
  ["address-missing", main("int x = 5;\nint* p = x;\nstd::cout << *p;")],
  ["missing-key", main('std::map<std::string, int> m;\nstd::cout << m.at("x");').replace("#include <vector>", "#include <map>")],
  ["copy-owner", `${head}#include <memory>\nint main() { auto a = std::make_unique<int>(1); auto b = a; }`],
  ["abstract-object", `${head}struct A { virtual int f() const = 0; };\nint main() { A a; }`],
  ["not-an-override", `${head}struct A { virtual int f() const { return 1; } };\nstruct B : A { int f() override { return 2; } };\nint main() { B b; }`],
  ["no-constructor", `${head}class A { public: explicit A(int) {} };\nint main() { A a; }`],
  ["needs-arrow", `${head}#include <memory>\nstruct A { int x = 1; };\nint main() { auto p = std::make_unique<A>(); std::cout << p.x; }`],
  ["private-member", `${head}class A { int n = 1; };\nint main() {\nA a;\nstd::cout << a.n;\n}`],
  ["missing-semicolon", main('std::cout << "Hi"\nreturn 0;')],
  ["out-of-bounds", main("std::vector<int> v = {1, 2};\nstd::cout << v.at(5);")],
  ["out-of-bounds", main("std::vector<int> v = {1, 2};\nstd::cout << v[5];")],
  ["not-a-number", main('std::cout << std::stoi("abc");')],
  ["empty-container", main("std::vector<int> v;\nstd::cout << v.back();")],
  ["uncaught-exception", `${head}#include <stdexcept>\nint main() { throw std::runtime_error("no bike"); }`],
])("%s", async (mistake, code) => {
  const found = explainRun(await runner.run({ language: "cpp", code, stdin: "" }));
  expect(found.map((e) => e.mistake), JSON.stringify(found)).toContain(mistake);
}, 60_000);
