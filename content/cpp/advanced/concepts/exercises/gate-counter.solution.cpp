#include <concepts>
#include <iostream>
#include <string>

template <typename C>
concept Counter = requires(C c, const C& cc) {
    c.pass();
    { cc.count() } -> std::same_as<int>;
};

struct Gate {
    int passed = 0;
    void pass() { ++passed; }
    int count() const { return passed; }
};

struct Turnstile {
    int turns = 0;
    void pass() { turns += 2; }
    int count() const { return turns / 2; }
};

template <Counter A, Counter B>
int total(const A& a, const B& b) {
    return a.count() + b.count();
}

static_assert(Counter<Gate>);
static_assert(Counter<Turnstile>);

int main() {
    Gate valley;
    Turnstile summit;
    std::string where;
    while (std::cin >> where) {
        if (where == "valley") {
            valley.pass();
        } else if (where == "summit") {
            summit.pass();
        }
    }
    std::cout << "valley: " << valley.count() << "\n";
    std::cout << "summit: " << summit.count() << "\n";
    std::cout << "total: " << total(valley, summit) << "\n";
    return 0;
}
