#include <iomanip>
#include <iostream>

int main() {
    const double total = 1234567.5;
    std::cout << total << "\n";
    std::cout << std::setprecision(2) << 812.5 << "\n";
    std::cout << std::fixed << 812.5 << "\n";
    std::cout << total << "\n";
    return 0;
}
