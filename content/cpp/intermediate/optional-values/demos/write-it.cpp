#include <iostream>
#include <optional>
#include <vector>

std::optional<double> average(const std::vector<int>& degrees) {
    if (degrees.empty()) {
        return std::nullopt;
    }
    int sum = 0;
    for (int d : degrees) {
        sum += d;
    }
    return static_cast<double>(sum) / static_cast<double>(degrees.size());
}

int main() {
    std::optional<double> night = average({-3, -6});
    if (night) {
        std::cout << "Average: " << *night << " degrees\n";
    }
    std::cout << "Summer: " << average({}).value_or(0.0) << "\n";
    return 0;
}
