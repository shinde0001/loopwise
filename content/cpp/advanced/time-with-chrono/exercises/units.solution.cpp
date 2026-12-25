#include <chrono>
#include <iostream>
#include <string>

int main() {
    std::chrono::seconds total{0};
    int amount = 0;
    std::string unit;
    while (std::cin >> amount >> unit) {
        if (unit == "s") {
            total += std::chrono::seconds(amount);
        } else if (unit == "min") {
            total += std::chrono::minutes(amount);
        } else if (unit == "h") {
            total += std::chrono::hours(amount);
        }
    }
    std::cout << "total: " << total.count() << " s\n";
    return 0;
}
