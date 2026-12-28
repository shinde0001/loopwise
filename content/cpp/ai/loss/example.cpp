#include <array>
#include <iomanip>
#include <iostream>

constexpr int days = 4;

const std::array<float, days> x = {1.0f, 2.0f, 3.0f, 4.0f};
const std::array<float, days> y = {3.0f, 5.0f, 7.0f, 9.0f};

float loss_of(float weight, float bias) {
    float sum = 0.0f;
    for (int i = 0; i < days; i++) {
        float miss = weight * x[i] + bias - y[i];
        sum += miss * miss;
    }
    return sum / days;
}

int main() {
    const std::array<float, 4> weights = {0.0f, 0.0f, 2.0f, 2.0f};
    const std::array<float, 4> biases = {0.0f, 6.0f, 0.0f, 1.0f};
    std::cout << std::fixed;
    for (int m = 0; m < 4; m++) {
        std::cout << std::setprecision(1) << "weight " << weights[m] << " bias " << biases[m]
                  << ": loss " << std::setprecision(3) << std::setw(6) << loss_of(weights[m], biases[m]) << "\n";
    }
    return 0;
}
