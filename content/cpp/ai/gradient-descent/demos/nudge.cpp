#include <array>
#include <iomanip>
#include <iostream>

const std::array<float, 4> x = {1.0f, 2.0f, 3.0f, 4.0f};
const std::array<float, 4> y = {3.0f, 5.0f, 7.0f, 9.0f};

float loss_of(float weight, float bias) {
    float sum = 0.0f;
    for (int i = 0; i < 4; i++) {
        float miss = weight * x[i] + bias - y[i];
        sum += miss * miss;
    }
    return sum / 4;
}

int main() {
    float nudge = 0.01f;
    float here = loss_of(0.0f, 0.0f);
    float weight_up = loss_of(nudge, 0.0f);
    float bias_up = loss_of(0.0f, nudge);
    std::cout << std::fixed << std::setprecision(2);
    std::cout << "loss here:            " << here << "\n";
    std::cout << "weight up a little:   " << weight_up << "\n";
    std::cout << "bias up a little:     " << bias_up << "\n";
    std::cout << std::setprecision(1);
    std::cout << "slope for the weight: " << (weight_up - here) / nudge << "\n";
    std::cout << "slope for the bias:   " << (bias_up - here) / nudge << "\n";
    return 0;
}
