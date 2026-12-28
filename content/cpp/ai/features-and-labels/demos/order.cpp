#include <array>
#include <iostream>
#include <vector>

float predict(const std::vector<float>& x) {
    const std::array<float, 2> weights{2.0f, 0.1f};
    return weights[0] * x[0] + weights[1] * x[1] + 1.0f;
}

int main() {
    const std::vector<float> in_training_order{3.0f, 5.0f};
    const std::vector<float> swapped{5.0f, 3.0f};
    std::cout << "guests, wind: " << predict(in_training_order) << "\n";
    std::cout << "wind, guests: " << predict(swapped) << "\n";
    return 0;
}
