#include <iomanip>
#include <iostream>

int main() {
    std::cout << std::left << std::setw(12) << "Station";
    std::cout << std::right << std::setw(8) << "Guests" << "\n";
    std::cout << std::left << std::setw(12) << "Valley";
    std::cout << std::right << std::setw(8) << 18 << "\n";
    std::cout << std::left << std::setw(12) << "Summit";
    std::cout << std::right << std::setw(8) << 7 << "\n";
    return 0;
}
