#include <cmath>
#include <iostream>

int main() {
    double price = 9.95;
    std::cout << static_cast<int>(price * 100) << "\n";
    std::cout << static_cast<int>(std::round(price * 100)) << "\n";
    return 0;
}
