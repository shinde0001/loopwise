#include <compare>
#include <iostream>

class Metres {
public:
    explicit Metres(int value) : value_(value) {}
    int value() const { return value_; }
    auto operator<=>(const Metres&) const = default;

private:
    int value_ = 0;
};

int main() {
    Metres a(300);
    Metres b(500);
    std::cout << (a < b ? "a is shorter" : "a is not shorter") << "\n";
    std::cout << (a == Metres(300) ? "a is 300" : "a is not 300") << "\n";
    return 0;
}
