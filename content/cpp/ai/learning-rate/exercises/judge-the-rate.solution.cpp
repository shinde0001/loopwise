#include <array>
#include <cmath>
#include <iostream>

// Takes 20 steps and gives back the loss after them. This part is ready.
float train(float rate) {
    std::array<float, 4> x = {1.0f, 2.0f, 3.0f, 4.0f};
    std::array<float, 4> y = {3.0f, 5.0f, 7.0f, 9.0f};
    float weight = 0.0f;
    float bias = 0.0f;
    float loss = 0.0f;
    for (int step = 0; step <= 20; step++) {
        float weight_slope = 0.0f;
        float bias_slope = 0.0f;
        loss = 0.0f;
        for (int i = 0; i < 4; i++) {
            float miss = weight * x[i] + bias - y[i];
            weight_slope += 2 * miss * x[i] / 4;
            bias_slope += 2 * miss / 4;
            loss += miss * miss / 4;
        }
        weight -= rate * weight_slope;
        bias -= rate * bias_slope;
    }
    return loss;
}

int main() {
    float rate = 0.0f;
    std::cin >> rate;
    float loss = train(rate);
    if (std::isnan(loss) || loss > 41.0f) {
        std::cout << "too big\n";
    } else if (loss > 1.0f) {
        std::cout << "too small\n";
    } else {
        std::cout << "good\n";
    }
    return 0;
}
