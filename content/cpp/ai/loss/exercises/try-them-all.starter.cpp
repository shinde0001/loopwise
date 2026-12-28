#include <array>
#include <iomanip>
#include <iostream>

float loss_of(float weight, float bias, const std::array<float, 4>& y) {
    float sum = 0.0f;
    for (int i = 0; i < 4; i++) {
        float miss = weight * static_cast<float>(i + 1) + bias - y[i];
        sum += miss * miss;
    }
    return sum / 4;
}

int main() {
    std::array<float, 4> y = {0.0f, 0.0f, 0.0f, 0.0f};
    for (float& value : y) {
        std::cin >> value;
    }
    float best_w = 0.0f;
    float best_b = 0.0f;
    float best = loss_of(best_w, best_b, y);
    // Try the other settings here, and keep the best one.
    (void)best_w;
    std::cout << std::fixed << std::setprecision(1) << "weight " << best_w << " bias " << best_b
              << " loss " << std::setprecision(3) << best << "\n";
    return 0;
}
