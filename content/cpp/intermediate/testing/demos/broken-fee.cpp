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
    std::cout << "evening, 30 years: " << fee(30, true) << "\n";
    std::cout << "day, 30 years: " << fee(30, false) << "\n";
    std::cout << "day, 16 years: " << fee(16, false) << "\n";
    return 0;
}
