#include <cassert>
#include <iostream>
#include <stdexcept>

int fee(int age, bool evening) {
    if (age < 0) {
        throw std::invalid_argument("age below 0");
    }
    if (age < 6) {
        return 0;
    }
    if (age <= 16) {
        return 10;
    }
    if (evening) {
        return 15;
    }
    return 20;
}

int main() {
    assert(fee(3, false) == 0);
    assert(fee(30, true) == 15);
    assert(fee(16, false) == 20);
    assert(fee(10, false) == 10);
    std::cout << "all checks passed\n";
    return 0;
}
