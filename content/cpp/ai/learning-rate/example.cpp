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

float train(float rate, int steps) {
    float weight = 0.0f;
    float bias = 0.0f;
    for (int s = 0; s < steps; s++) {
        float weight_slope = 0.0f;
        float bias_slope = 0.0f;
        for (int i = 0; i < days; i++) {
            float miss = weight * x[i] + bias - y[i];
            weight_slope += 2 * miss * x[i] / days;
            bias_slope += 2 * miss / days;
        }
        weight -= rate * weight_slope;
        bias -= rate * bias_slope;
    }
    return loss_of(weight, bias);
}

int main() {
    const std::array<float, 6> rates = {0.001f, 0.01f, 0.05f, 0.1f, 0.12f, 0.15f};
    std::cout << std::fixed << std::setprecision(3);
    std::cout << "no training: loss " << train(0.0f, 0) << "\n";
    for (float rate : rates) {
        std::cout << "rate " << rate << ": loss " << train(rate, 10) << "\n";
    }
    return 0;
}
