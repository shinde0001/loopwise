#include <array>
#include <cmath>
#include <iomanip>
#include <iostream>

float sigmoid(float z) {
    return 1.0f / (1.0f + std::exp(-z));
}

int main() {
    float x = 1.0f;
    std::array<float, 2> y = {1.0f, 0.0f};
    float hidden_weight = 0.0f;
    std::array<float, 2> output_weights = {2.0f, -1.0f};
    std::array<float, 2> output_bias = {-1.0f, 0.5f};
    float hidden = sigmoid(hidden_weight * x);
    float sum = 0.0f;
    std::cout << std::fixed;
    for (int i = 0; i < 2; i++) {
        float p = sigmoid(output_weights[i] * hidden + output_bias[i]);
        float blame = 2 * (p - y[i]) / 2 * p * (1 - p);
        sum += blame * output_weights[i];
        std::cout << "output " << i << ": p " << std::setprecision(2) << p << ", blame " << std::showpos
                  << std::setprecision(3) << blame << ", sent back " << blame * output_weights[i]
                  << std::noshowpos << "\n";
    }
    float hidden_blame = sum * hidden * (1 - hidden);
    float slope = hidden_blame * x;
    std::cout << "hidden: " << std::setprecision(2) << hidden << ", blame " << std::showpos
              << std::setprecision(5) << hidden_blame << std::noshowpos << "\n";
    hidden_weight -= 1.0f * slope;
    std::cout << "hidden weight: 0 -> " << hidden_weight << "\n";
    return 0;
}
