#include <concepts>
#include <iostream>

template <typename C>
concept Counter = requires(C c, const C& cc) {
    { cc.count() } -> std::same_as<int>;
    c.reset();
};

struct Gate {
    int passed = 0;
    int count() const { return passed; }
    void reset() { passed = 0; }
};

template <Counter C>
int take_count(C& c) {
    int n = c.count();
    c.reset();
    return n;
}

int main() {
    Gate valley{12};
    std::cout << take_count(valley) << " " << valley.count() << "\n";
    std::cout << "Gate is a Counter: " << Counter<Gate> << "\n";
    return 0;
}
