import { expect, it } from "vitest";
import { runner } from "@/lib/runner";

const code = `#include <iostream>
#include <map>
#include <string>
#include <vector>
struct Trip { std::string name; int minutes; };
int total(const std::vector<int>& days) {
    int sum = 0;
    for (int d : days) sum += d;
    return sum;
}
int main() {
    std::string s = "Mira";
    std::string empty;
    std::vector<int> v = {1, 2};
    v.push_back(3);
    std::vector<std::string> names = {"Jo", "Ann"};
    std::map<std::string, int> m;
    m[s] = 5;
    Trip t{"Jo", 7};
    std::cout << total(v) << "\\n";
    return 0;
}
`;

it("C++ text, lists and maps are shown as the student wrote them", async () => {
  const r = await runner.trace({ language: "cpp", code, stdin: "" });
  expect(r.status).toBe("ok");
  const main = r.steps.at(-1)!.frames[0].vars;
  const v = (n: string) => main.find((x) => x.name === n)!.value;
  expect(v("s")).toMatchObject({ type: "std::string", text: '"Mira"' });
  expect(v("empty").text).toBe('""');
  expect(v("v").type).toBe("std::vector<int>");
  expect(v("v").children!.map((c) => c.value.text)).toEqual(["1", "2", "3"]);
  expect(v("names").type).toBe("std::vector<std::string>");
  expect(v("names").children!.map((c) => c.value.text)).toEqual(['"Jo"', '"Ann"']);
  expect(v("m").type).toBe("std::map<std::string, int>");
  expect(v("m").children!.map((c) => [c.name, c.value.text])).toEqual([['"Mira"', "5"]]);
  expect(v("t").children!.map((c) => c.value.text)).toEqual(['"Jo"', "7"]);
  // A reference parameter shows the items of the list it stands for.
  const days = r.steps.flatMap((s) => s.frames).find((f) => f.name.startsWith("total"))!.vars.find((x) => x.name === "days")!.value;
  expect(days.text).toBe("[3 items]");
}, 60_000);

it("owners, sets, pairs and objects with a base class can be read", async () => {
  const r = await runner.trace({ language: "cpp", stdin: "", code: `#include <array>
#include <memory>
#include <optional>
#include <set>
#include <string>
#include <unordered_map>
#include <vector>
class Car {
public:
    explicit Car(int n) : number_{n} {}
    virtual ~Car() = default;
private:
    int number_;
};
class BigCar : public Car {
public:
    explicit BigCar(int n) : Car{n} {}
private:
    std::string note_{"big"};
};
int main() {
    std::unique_ptr<Car> a = std::make_unique<BigCar>(7);
    std::shared_ptr<int> s = std::make_shared<int>(5);
    std::shared_ptr<int> s2 = s;
    std::optional<int> none;
    std::optional<int> some = 3;
    std::vector<std::unique_ptr<Car>> cars;
    cars.push_back(std::move(a));
    std::array<int, 2> arr = {1, 2};
    std::set<int> st = {2, 1};
    std::unordered_map<std::string, int> um = {{"x", 1}};
    std::pair<int, std::string> p = {1, "a"};
    BigCar b{9};
    auto f = [&b](int x) { return x; };
    return f(0);
}
` });
  const all = r.steps.at(-1)!.frames[0].vars, v = (n: string) => all.find((x) => x.name === n)!.value;
  const kids = (n: string) => v(n).children?.map((c) => [c.name, c.value.text]);
  expect(v("a")).toMatchObject({ type: "std::unique_ptr<Car>", text: "empty" });
  expect(v("s").text).toBe("owns 5");
  expect(v("s").same).toBe(v("s2").same);
  expect([v("none").text, v("some").text]).toEqual(["empty", "3"]);
  expect(v("cars").type).toBe("std::vector<std::unique_ptr<Car>>");
  expect(v("cars").children![0].value).toMatchObject({ text: "owns a BigCar" });
  expect(kids("b")).toEqual([["number_", "9"], ["note_", '"big"']]);
  expect(kids("arr")).toEqual([["0", "1"], ["1", "2"]]);
  expect(kids("p")).toEqual([["first", "1"], ["second", '"a"']]);
  expect(v("f").text).toBe("a function");
  expect(kids("st")?.map((x) => x[1])).toEqual(["1", "2"]);
  expect(kids("um")).toEqual([['"x"', "1"]]);
}, 60_000);
