#include <concepts>
#include <iostream>
#include <string>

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
    return 0;
}
