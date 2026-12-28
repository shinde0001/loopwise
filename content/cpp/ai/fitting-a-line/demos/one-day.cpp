#include <array>
#include <iomanip>
#include <iostream>

int main() {
    std::array<float, 4> x = {1.0f, 2.0f, 3.0f, 4.0f};
    std::array<float, 4> y = {3.0f, 5.0f, 7.0f, 9.0f};
    float weight = 0.0f;
    float bias = 7.0f;
    std::cout << std::fixed << std::setprecision(1) << std::showpos;
    for (int i = 0; i < 4; i++) {
        std::cout << "x " << std::noshowpos << x[i] << std::showpos
                  << ": miss " << weight * x[i] + bias - y[i] << "\n";
    }
    return 0;
}
