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
    const std::array<Model, 3> settings = {{{0.0f, 0.0f}, {1.0f, 2.0f}, {2.0f, 1.0f}}};
    std::cout << std::fixed << std::setprecision(1);
    std::cout << "weight bias |  x=1  x=2  x=3  x=4\n";
    for (const Model& m : settings) {
        std::cout << std::setw(6) << m.weight << " " << std::setw(4) << m.bias << " |";
        for (int x = 1; x <= 4; x++) {
            std::cout << " " << std::setw(4) << predict(m, static_cast<float>(x));
        }
        std::cout << "\n";
    }
    std::cout << "size of one model: " << sizeof(Model) << " bytes\n";
    return 0;
}
