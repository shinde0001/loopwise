#include <iostream>
#include <optional>
#include <vector>

std::optional<int> first_above(const std::vector<int>& winds, int limit) {
    for (int i = 0; i < static_cast<int>(winds.size()); i++) {
        if (winds[i] > limit) {
            return i;
        }
    }
    return std::nullopt;
}

int main() {
    int limit = 0;
    std::cin >> limit;
    std::vector<int> winds;
    int w = 0;
    while (std::cin >> w) {
        winds.push_back(w);
    }
    std::optional<int> first = first_above(winds, limit);
    if (first) {
        std::cout << "First above " << limit << " at position " << *first << "\n";
    } else {
        std::cout << "Never above " << limit << "\n";
    }
    return 0;
}
