#include <fstream>
#include <iostream>
#include <optional>
#include <string>

std::optional<float> load_weight(const std::string& name) {
    std::ifstream in(name);
    float weight = 0;
    if (!(in >> weight)) {
        return std::nullopt;
    }
    return weight;
}

int main() {
    for (int day = 1; day <= 2; ++day) {
        std::optional<float> weight = load_weight("queue.model");
        if (!weight) {
            std::cout << "day " << day << ": no model, Rafael decides\n";
        } else {
            std::cout << "day " << day << ": model found\n";
        }
    }
    return 0;
}
