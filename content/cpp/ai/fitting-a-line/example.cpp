#include <array>
#include <iomanip>
#include <iostream>

constexpr int days = 4;

const std::array<float, days> x = {1.0f, 2.0f, 3.0f, 4.0f};
const std::array<float, days> y = {3.0f, 5.0f, 7.0f, 9.0f};

float predict(float weight, float bias, float input) {
    return weight * input + bias;
}

void show_misses(float weight, float bias) {
    std::cout << "weight " << weight << " bias " << bias << " | misses";
    for (int i = 0; i < days; i++) {
        float miss = predict(weight, bias, x[i]) - y[i];
        std::cout << " " << std::showpos << miss << std::noshowpos;
    }
    std::cout << "\n";
}

int main() {
    std::cout << std::fixed << std::setprecision(1);
    show_misses(0.0f, 0.0f);
    show_misses(1.0f, 0.0f);
    show_misses(2.0f, 0.0f);
    show_misses(2.0f, 1.0f);
    return 0;
}
