#include <iostream>

int main() {
    int total = 347;
    int guests = 5;
    std::cout << static_cast<double>(total / guests) << "\n";
    std::cout << static_cast<double>(total) / guests << "\n";
    return 0;
}
