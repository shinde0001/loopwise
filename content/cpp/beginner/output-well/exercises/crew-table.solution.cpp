#include <iomanip>
#include <iostream>
#include <string>

int main() {
    const std::string first = "Edda";
    const std::string second = "Rafael";
    const double firstHours = 8.0;
    const double secondHours = 10.5;

    std::cout << std::fixed << std::setprecision(1);
    std::cout << std::left << std::setw(10) << "Name" << std::right << std::setw(6) << "Hours" << "\n";
    std::cout << std::left << std::setw(10) << first << std::right << std::setw(6) << firstHours << "\n";
    std::cout << std::left << std::setw(10) << second << std::right << std::setw(6) << secondHours << "\n";

    return 0;
}
