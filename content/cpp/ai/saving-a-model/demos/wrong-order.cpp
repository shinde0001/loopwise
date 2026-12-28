#include <iomanip>
#include <iostream>
#include <sstream>

struct Model {
    float visitors_weight;
    float rain_weight;
    float bias;
};

float predict(const Model& m, float visitors, float rain) {
    return m.visitors_weight * visitors + m.rain_weight * rain + m.bias;
}

int main() {
    Model saved{2, -1, 6};
    std::stringstream file;
    // Written as visitors weight, rain weight, bias ...
    file << std::setprecision(9) << saved.visitors_weight << " " << saved.rain_weight << " " << saved.bias << "\n";

    // ... and read as rain weight, visitors weight, bias.
    Model loaded{};
    file >> loaded.rain_weight >> loaded.visitors_weight >> loaded.bias;
    std::cout << std::fixed << std::setprecision(1);
    std::cout << "saved:  " << predict(saved, 1.5f, 1) << " minutes\n";
    std::cout << "loaded: " << predict(loaded, 1.5f, 1) << " minutes\n";
    return 0;
}
