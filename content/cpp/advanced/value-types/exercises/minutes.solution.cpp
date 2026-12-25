#include <iostream>

class Minutes {
public:
    explicit Minutes(int value) : value_(value) {}
    int value() const { return value_; }
    bool operator==(const Minutes&) const = default;

private:
    int value_ = 0;
};

Minutes add(Minutes a, Minutes b) {
    return Minutes(a.value() + b.value());
}

int main() {
    int a = 0;
    int b = 0;
    std::cin >> a >> b;
    Minutes first(a);
    Minutes second(b);
    std::cout << (first == second ? "same" : "different") << "\n";
    std::cout << "Together: " << add(first, second).value() << " minutes\n";
    return 0;
}
