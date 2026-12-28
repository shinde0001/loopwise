#include <array>
#include <iomanip>
#include <iostream>

const std::array<float, 4> x = {1.0f, 2.0f, 3.0f, 4.0f};
const std::array<float, 4> y = {3.0f, 5.0f, 7.0f, 9.0f};

float weight_slope(float weight, float bias) {
    float sum = 0.0f;
    for (int i = 0; i < 4; i++) {
        sum += 2 * (weight * x[i] + bias - y[i]) * x[i];
    }
    return sum / 4;
}

float bias_slope(float weight, float bias) {
    float sum = 0.0f;
    for (int i = 0; i < 4; i++) {
        sum += 2 * (weight * x[i] + bias - y[i]);
    }
    return sum / 4;
}

int main() {
    float weight = 0.0f;
    float bias = 0.0f;
    weight -= 0.05f * weight_slope(weight, bias);
    bias -= 0.05f * bias_slope(weight, bias);
    std::cout << std::fixed << std::setprecision(2);
    std::cout << "weight " << weight << ", bias " << bias << "\n";
    return 0;
}
