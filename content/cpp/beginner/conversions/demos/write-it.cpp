#include <iomanip>
#include <iostream>
#include <string>

int main() {
    int kilograms = 1530;
    int guests = 19;

    std::cout << kilograms / guests << "\n";
    std::cout << static_cast<double>(kilograms) / guests << "\n";

    std::string height = "2840 m";
    std::cout << std::stoi(height) + 100 << "\n";
    return 0;
}
