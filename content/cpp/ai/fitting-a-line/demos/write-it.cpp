#include <array>
#include <iomanip>
#include <iostream>

int main() {
    std::array<float, 4> x = {1.0f, 2.0f, 3.0f, 4.0f};
    std::array<float, 4> y = {5.0f, 8.0f, 11.0f, 14.0f};
    float weight = 0.0f;
    float bias = 0.0f;
    std::cout << std::fixed << std::setprecision(1);
    for (int i = 0; i < 4; i++) {
        float p = weight * x[i] + bias;
        std::cout << "x " << x[i] << ": said " << p << ", right " << y[i]
                  << ", miss " << std::showpos << p - y[i] << std::noshowpos << "\n";
    }
    return 0;
}
