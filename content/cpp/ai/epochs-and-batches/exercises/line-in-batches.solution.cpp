#include <array>
#include <iomanip>
#include <iostream>

const std::array<float, 4> x = {1.0f, 2.0f, 3.0f, 4.0f};
const std::array<float, 4> y = {3.0f, 5.0f, 7.0f, 9.0f};

// One step with the days first, first + 1, ... This part is ready.
void take_step(float& weight, float& bias, int first, int batch) {
    float weight_slope = 0.0f;
    float bias_slope = 0.0f;
    for (int i = first; i < first + batch; i++) {
        float miss = weight * x[i] + bias - y[i];
        weight_slope += 2 * miss * x[i] / static_cast<float>(batch);
        bias_slope += 2 * miss / static_cast<float>(batch);
    }
    weight -= 0.02f * weight_slope;
    bias -= 0.02f * bias_slope;
}

int main() {
    int batch = 0;
    int epochs = 0;
    std::cin >> batch >> epochs;
    if (batch != 1 && batch != 2 && batch != 4) {
        return 1;
    }
    float weight = 0.0f;
    float bias = 0.0f;
    int steps = 0;
    for (int epoch = 0; epoch < epochs; epoch++) {
        for (int first = 0; first < 4; first += batch) {
            take_step(weight, bias, first, batch);
            steps++;
        }
    }
    std::cout << std::fixed << std::setprecision(3);
    std::cout << "steps " << steps << " weight " << weight << " bias " << bias << "\n";
    return 0;
}
