#include <array>
#include <iomanip>
#include <iostream>

int main() {
    std::array<float, 4> x = {1.0f, 2.0f, 3.0f, 4.0f};
    std::array<float, 4> y = {3.0f, 5.0f, 7.0f, 9.0f};
    float bias = 1.0f;
    std::cout << std::fixed;
    for (int k = 0; k <= 8; k++) {
        float weight = 1.0f + static_cast<float>(k) * 0.25f;
        float sum = 0.0f;
        for (int i = 0; i < 4; i++) {
            float miss = weight * x[i] + bias - y[i];
            sum += miss * miss;
        }
        std::cout << std::setprecision(2) << "weight " << weight << ": loss "
                  << std::setprecision(3) << sum / 4 << "\n";
    }
    return 0;
}
