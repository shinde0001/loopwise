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
    float weight = 0.0f;
    float bias = 0.0f;
    std::cin >> weight >> bias;
    float slope = (loss_of(weight + 0.01f, bias) - loss_of(weight, bias)) / 0.01f;
    std::cout << std::fixed << std::setprecision(1);
    std::cout << "slope " << slope << "\n";
    std::cout << (slope < 0.0f ? "turn up" : "turn down") << "\n";
    return 0;
}
