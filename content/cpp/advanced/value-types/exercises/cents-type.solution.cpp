#include <iostream>
#include <stdexcept>
#include <string>

class Cents {
public:
    explicit Cents(long value) : value_(value) {
        if (value < 0) {
            throw std::invalid_argument("no negative money");
        }
    }
    long value() const { return value_; }

private:
    long value_ = 0;
};

Cents operator+(Cents a, Cents b) {
    return Cents(a.value() + b.value());
}

Cents operator*(Cents a, long times) {
    return Cents(a.value() * times);
}

std::string text(Cents c) {
    long rest = c.value() % 100;
    return std::to_string(c.value() / 100) + "." + (rest < 10 ? "0" : "") + std::to_string(rest);
}

int main() {
    Cents total(0);
    long price = 0;
    long count = 0;
    while (std::cin >> price >> count) {
        try {
            Cents line = Cents(price) * count;
            std::cout << "Line: " << text(line) << "\n";
            total = total + line;
        } catch (const std::invalid_argument& e) {
            std::cout << "Refused: " << e.what() << "\n";
        }
    }
    std::cout << "Total: " << text(total) << "\n";
    return 0;
}
