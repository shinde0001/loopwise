#include <array>
#include <iomanip>
#include <iostream>

int main() {
    std::array<float, 4> x = {1.0f, 2.0f, 3.0f, 4.0f};
    std::array<float, 4> y = {3.0f, 5.0f, 7.0f, 9.0f};
    float weight = 0.0f;
    float bias = 0.0f;
    float rate = 0.15f;
    std::cout << std::fixed << std::setprecision(2);
    for (int step = 0; step < 5; step++) {
        float weight_slope = 0.0f;
        float bias_slope = 0.0f;
        float loss = 0.0f;
        for (int i = 0; i < 4; i++) {
            float miss = weight * x[i] + bias - y[i];
            weight_slope += 2 * miss * x[i] / 4;
            bias_slope += 2 * miss / 4;
            loss += miss * miss / 4;
        }
        std::cout << "weight " << std::setw(5) << weight << ", slope " << std::setw(7) << weight_slope
                  << ", loss " << std::setw(7) << loss << "\n";
        weight -= rate * weight_slope;
        bias -= rate * bias_slope;
    }
    return 0;
}
