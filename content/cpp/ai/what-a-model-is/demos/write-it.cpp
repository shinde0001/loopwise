#include <array>
#include <iomanip>
#include <iostream>

int main() {
    const std::array<float, 4> x = {1.0f, 2.0f, 3.0f, 4.0f};
    const std::array<float, 4> y = {3.0f, 5.0f, 7.0f, 9.0f};
    float weight = 1.5f;
    float bias = 1.0f;
    std::cout << std::fixed << std::setprecision(1);
    for (int i = 0; i < 4; i++) {
        float p = weight * x[i] + bias;
        std::cout << "x " << x[i] << ": predicted " << p << ", right answer " << y[i] << "\n";
    }
    return 0;
}
