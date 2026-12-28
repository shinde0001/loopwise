#include <array>
#include <iomanip>
#include <iostream>

struct Model {
    float weight;
    float bias;
};

float predict(const Model& m, float x) {
    return m.weight * x + m.bias;
}

int main() {
    std::cout << std::fixed << std::setprecision(1);
    const std::array<Model, 3> settings = {{{0.0f, 0.0f}, {1.0f, 2.0f}, {2.0f, 1.0f}}};
    for (const Model& m : settings) {
        float p = predict(m, 3.0f);
        std::cout << "weight " << m.weight << ", bias " << m.bias << ": " << p << " minutes\n";
    }
    return 0;
}
