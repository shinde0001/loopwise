#include <algorithm>
#include <iostream>
#include <optional>
#include <vector>

std::optional<int> strongest(const std::vector<int>& winds) {
    if (winds.empty()) {
        return std::nullopt;
    }
    return *std::max_element(winds.begin(), winds.end());
}

void report(const std::vector<int>& winds) {
    std::optional<int> best = strongest(winds);
    if (best) {
        std::cout << "Strongest: " << *best << " km/h\n";
    } else {
        std::cout << "No readings\n";
    }
}

int main() {
    report({35, 52, 40});
    report({});
    return 0;
}
