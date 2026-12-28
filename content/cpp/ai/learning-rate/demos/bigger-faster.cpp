#include <array>
#include <iomanip>
#include <iostream>

const std::array<float, 4> x = {1.0f, 2.0f, 3.0f, 4.0f};
const std::array<float, 4> y = {3.0f, 5.0f, 7.0f, 9.0f};

int steps_needed(float rate) {
    float weight = 0.0f;
    float bias = 0.0f;
    for (int step = 0; step <= 1000; step++) {
        float weight_slope = 0.0f;
        float bias_slope = 0.0f;
        float loss = 0.0f;
        for (int i = 0; i < 4; i++) {
            float miss = weight * x[i] + bias - y[i];
            weight_slope += 2 * miss * x[i] / 4;
            bias_slope += 2 * miss / 4;
            loss += miss * miss / 4;
        }
        if (loss < 0.1f) {
            return step;
        }
        weight -= rate * weight_slope;
        bias -= rate * bias_slope;
    }
    return -1;
}

int main() {
    const std::array<float, 5> rates = {0.001f, 0.01f, 0.05f, 0.1f, 0.12f};
    std::cout << std::fixed << std::setprecision(3);
    for (float rate : rates) {
        int steps = steps_needed(rate);
        if (steps < 0) {
            std::cout << "rate " << rate << ": not in 1000 steps\n";
        } else {
            std::cout << "rate " << rate << ": " << steps << " steps\n";
        }
    }
    return 0;
}
