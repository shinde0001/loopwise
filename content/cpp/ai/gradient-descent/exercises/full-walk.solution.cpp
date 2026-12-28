#include <array>
#include <iomanip>
#include <iostream>

int main() {
    std::array<float, 4> y = {0.0f, 0.0f, 0.0f, 0.0f};
    int steps = 0;
    for (float& value : y) {
        std::cin >> value;
    }
    std::cin >> steps;
    float weight = 0.0f;
    float bias = 0.0f;
    for (int s = 0; s < steps; s++) {
        float weight_slope = 0.0f;
        float bias_slope = 0.0f;
        for (int i = 0; i < 4; i++) {
            float input = static_cast<float>(i + 1);
            float miss = weight * input + bias - y[i];
            weight_slope += 2 * miss * input / 4;
            bias_slope += 2 * miss / 4;
        }
        weight -= 0.05f * weight_slope;
        bias -= 0.05f * bias_slope;
    }
    float loss = 0.0f;
    for (int i = 0; i < 4; i++) {
        float miss = weight * static_cast<float>(i + 1) + bias - y[i];
        loss += miss * miss / 4;
    }
    std::cout << std::fixed << std::setprecision(2) << "weight " << weight << " bias " << bias
              << " loss " << std::setprecision(3) << loss << "\n";
    return 0;
}
