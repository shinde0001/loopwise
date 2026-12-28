#include <array>
#include <iostream>
#include <iomanip>

int main() {
    const std::array<int, 3> digits{0, 1, 7};
    std::array<int, 3> counts{0, 0, 0};
    int n = 0;
    std::cin >> n;
    for (int i = 0; i < n; ++i) {
        int y = 0;
        std::cin >> y;
        for (std::size_t d = 0; d < digits.size(); ++d) {
            if (y == digits[d]) {
                ++counts[d];
            }
        }
    }
    std::size_t best = 0;
    for (std::size_t d = 1; d < digits.size(); ++d) {
        if (counts[d] > counts[best]) {
            best = d;
        }
    }
    std::cout << std::fixed << std::setprecision(1);
    std::cout << "Always " << digits[best] << ": " << 100.0f * counts[best] / n << "%\n";
    return 0;
}
