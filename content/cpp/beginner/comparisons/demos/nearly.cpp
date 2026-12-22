#include <cmath>
#include <iostream>

int main() {
    std::cout << std::boolalpha;

    double sum = 0.1 + 0.2;
    std::cout << (sum == 0.3) << "\n";
    std::cout << (std::abs(sum - 0.3) < 0.001) << "\n";

    return 0;
}
