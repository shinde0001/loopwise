#include <iomanip>
#include <iostream>
#include <optional>
#include <string>

struct Model {
    float mean;
    float spread;
    float weight;
    float bias;
    float lowest;
    float highest;
};

std::optional<float> prepare(const Model& m, const std::string& text) {
    std::size_t used = 0;
    float visitors = 0;
    try {
        visitors = std::stof(text, &used);
    } catch (const std::exception&) {
        return std::nullopt;
    }
    if (used != text.size() || !(visitors >= m.lowest && visitors <= m.highest)) {
        return std::nullopt;
    }
    return (visitors - m.mean) / m.spread;
}

float predict(const Model& m, float x) {
    return m.weight * x + m.bias;
}

int main() {
    const Model m = {250, 100, 2, 6, 100, 400};
    int asked = 0;
    int refused = 0;
    std::cout << "Visitors expected, one number per line:\n";
    std::cout << std::fixed << std::setprecision(1);
    std::string text;
    while (std::getline(std::cin, text)) {
        ++asked;
        std::optional<float> x = prepare(m, text);
        if (x) {
            std::cout << "queue " << predict(m, *x) << " minutes\n";
        } else {
            ++refused;
            std::cout << "Rafael decides\n";
        }
    }
    std::cout << "asked " << asked << ", refused " << refused << "\n";
    return 0;
}
