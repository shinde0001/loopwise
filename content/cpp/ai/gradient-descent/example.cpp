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

void take_step(float& weight, float& bias, float rate) {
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

void show(int step, float weight, float bias) {
    std::cout << "step " << std::setw(4) << step << ": weight " << weight << " bias " << bias
              << " loss " << loss_of(weight, bias) << "\n";
}

int main() {
    float weight = 0.0f;
    float bias = 0.0f;
    int next = 1;
    std::cout << std::fixed << std::setprecision(3);
    show(0, weight, bias);
    for (int step = 1; step <= 1000; step++) {
        take_step(weight, bias, 0.05f);
        if (step == next) {
            show(step, weight, bias);
            next *= 10;
        }
    }
    return 0;
}
