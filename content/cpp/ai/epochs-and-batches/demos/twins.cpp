#include <array>
#include <cmath>
#include <iomanip>
#include <iostream>

float sigmoid(float z) {
    return 1.0f / (1.0f + std::exp(-z));
}

int main() {
    std::array<float, 2> hidden_weights = {0.0f, 0.0f};
    std::array<float, 2> output_weights = {0.5f, 0.5f};
    for (int step = 0; step < 100; step++) {
        std::array<float, 2> hidden{};
        for (int j = 0; j < 2; j++) {
            hidden[j] = sigmoid(hidden_weights[j] * 1.0f);
        }
        float p = sigmoid(output_weights[0] * hidden[0] + output_weights[1] * hidden[1]);
        float blame = 2 * (p - 1.0f) * p * (1 - p);
        for (int j = 0; j < 2; j++) {
            float hidden_blame = blame * output_weights[j] * hidden[j] * (1 - hidden[j]);
            output_weights[j] -= blame * hidden[j];
            hidden_weights[j] -= hidden_blame * 1.0f;
        }
    }
    std::cout << std::fixed << std::setprecision(3);
    std::cout << "hidden weights: " << hidden_weights[0] << " and " << hidden_weights[1] << "\n";
    std::cout << "output weights: " << output_weights[0] << " and " << output_weights[1] << "\n";
    return 0;
}
