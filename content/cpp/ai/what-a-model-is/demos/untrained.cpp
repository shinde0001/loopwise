#include <iomanip>
#include <iostream>

int main() {
    std::cout << std::fixed << std::setprecision(1);
    float weight = 0.0f;
    float bias = 0.0f;
    float x = 4.0f;
    std::cout << "For " << static_cast<int>(x * 100) << " visitors: " << weight * x + bias << " minutes\n";
    std::cout << "The program ended without an error.\n";
    return 0;
}
