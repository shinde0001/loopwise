#include <cmath>
#include <iomanip>
#include <iostream>

int main() {
    double across = 0.0;
    double up = 0.0;
    std::cin >> across >> up;

    double length = std::sqrt(across * across + up * up);
    std::cout << std::fixed << std::setprecision(1);
    std::cout << "Length: " << length << "\n";
    std::cout << "Order: " << static_cast<int>(std::ceil(length)) << "\n";
    return 0;
}
