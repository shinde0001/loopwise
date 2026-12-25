#include <iostream>

class Seats {
public:
    explicit Seats(int value) : value_(value) {}
    int value() const { return value_; }
    auto operator<=>(const Seats&) const = default;

private:
    int value_ = 0;
};

bool fits(Seats wanted, Seats free) {
    return wanted <= free;
}

int main() {
    Seats free(8);
    std::cout << (fits(Seats(5), free) ? "5 fit" : "5 do not fit") << "\n";
    std::cout << (fits(Seats(9), free) ? "9 fit" : "9 do not fit") << "\n";
    return 0;
}
