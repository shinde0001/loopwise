#include <array>
#include <iostream>
#include <vector>

int main() {
    const std::array<int, 3> digits{0, 1, 7};
    std::vector<int> y{0, 0, 0, 1, 1, 1, 2, 2, 2};
    std::vector<int> p{0, 0, 0, 1, 2, 2, 2, 2, 1};
    std::array<std::array<int, 3>, 3> matrix{};
    for (std::size_t i = 0; i < y.size(); ++i) {
        ++matrix[y[i]][p[i]];
    }
    for (std::size_t row = 0; row < 3; ++row) {
        std::cout << "true " << digits[row] << ":";
        for (std::size_t column = 0; column < 3; ++column) {
            std::cout << " " << matrix[row][column];
        }
        std::cout << "\n";
    }
    return 0;
}
