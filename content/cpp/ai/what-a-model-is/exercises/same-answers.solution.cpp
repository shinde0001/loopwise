#include <cmath>
#include <iomanip>
#include <iostream>

int main() {
    float w1 = 0.0f;
    float b1 = 0.0f;
    float w2 = 0.0f;
    float b2 = 0.0f;
    std::cin >> w1 >> b1 >> w2 >> b2;
    std::cout << std::fixed << std::setprecision(1);
    for (int x = 1; x <= 4; x++) {
        float a = w1 * static_cast<float>(x) + b1;
        float b = w2 * static_cast<float>(x) + b2;
        std::cout << x << " " << a << " " << b << " "
                  << (std::fabs(a - b) < 0.001f ? "same" : "different") << "\n";
    }
    return 0;
}
