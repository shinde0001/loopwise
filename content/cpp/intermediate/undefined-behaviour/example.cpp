#include <iostream>
#include <limits>
#include <optional>
#include <vector>

std::optional<int> add(int a, int b) {
    if (b > 0 && a > std::numeric_limits<int>::max() - b) {
        return std::nullopt;
    }
    if (b < 0 && a < std::numeric_limits<int>::min() - b) {
        return std::nullopt;
    }
    return a + b;
}

int main() {
    std::vector<int> wind = {35, 62, 18};
    std::size_t i = 3;
    if (i < wind.size()) {
        std::cout << wind[i] << "\n";
    } else {
        std::cout << "no reading " << i << "\n";
    }
    std::optional<int> big = add(2000000000, 2000000000);
    std::cout << (big ? "sum ok" : "sum too big") << "\n";
    return 0;
}
