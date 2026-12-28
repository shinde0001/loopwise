#include <array>
#include <iomanip>
#include <iostream>

constexpr std::size_t days = 12;
using Series = std::array<float, days>;

const Series train_x{1.03f, 1.41f, 2.12f, 2.42f, 3.06f, 3.68f, 4.01f, 4.36f, 4.93f, 5.23f, 5.71f, 6.12f};
const Series train_y{3.3f, 5.1f, 7.6f, 4.7f, 4.6f, 9.0f, 9.5f, 10.0f, 10.5f, 10.5f, 13.7f, 13.3f};
const Series valid_x{1.49f, 1.92f, 2.40f, 3.11f, 3.44f, 3.97f, 4.31f, 4.74f, 5.08f, 5.42f, 5.78f, 6.47f};
const Series valid_y{5.6f, 3.5f, 6.7f, 6.4f, 8.6f, 9.5f, 8.7f, 9.7f, 11.9f, 11.9f, 11.8f, 15.2f};

int main() {
    float weight = 0.0f;
    float bias = 0.0f;
    for (int epoch = 0; epoch < 5000; ++epoch) {
        float weight_slope = 0.0f;
        float bias_slope = 0.0f;
        for (std::size_t i = 0; i < days; ++i) {
            float miss = weight * train_x[i] + bias - train_y[i];
            weight_slope += 2.0f * miss * train_x[i] / days;
            bias_slope += 2.0f * miss / days;
        }
        weight -= 0.02f * weight_slope;
        bias -= 0.02f * bias_slope;
    }
    float train_loss = 0.0f;
    float valid_loss = 0.0f;
    for (std::size_t i = 0; i < days; ++i) {
        float train_miss = weight * train_x[i] + bias - train_y[i];
        float valid_miss = weight * valid_x[i] + bias - valid_y[i];
        train_loss += train_miss * train_miss / days;
        valid_loss += valid_miss * valid_miss / days;
    }
    std::cout << std::fixed << std::setprecision(2);
    std::cout << "p = " << weight << " * x + " << bias << "\n";
    std::cout << "training " << train_loss << ", validation " << valid_loss << "\n";
    return 0;
}
