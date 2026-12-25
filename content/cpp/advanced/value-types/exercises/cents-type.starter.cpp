#include <iostream>
#include <stdexcept>
#include <string>

class Cents {
public:
    explicit Cents(long value) : value_(value) {}
    long value() const { return value_; }

private:
    long value_ = 0;
};

int main() {
    Cents total(0);
    long price = 0;
    long count = 0;
    while (std::cin >> price >> count) {
        std::cout << "Line: " << price * count << "\n";
    }
    std::cout << "Total: " << total.value() << "\n";
    return 0;
}
