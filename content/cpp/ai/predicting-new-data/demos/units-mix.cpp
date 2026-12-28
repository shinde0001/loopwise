#include <iomanip>
#include <iostream>

float predict(float visitors) {
    float x = (visitors - 250) / 100;
    return 2 * x + 6;
}

int main() {
    std::cout << std::fixed << std::setprecision(1);
    std::cout << "300 visitors:                   " << predict(300) << " minutes\n";
    std::cout << "3 (hundreds) taken as visitors: " << predict(3) << " minutes\n";
    return 0;
}
