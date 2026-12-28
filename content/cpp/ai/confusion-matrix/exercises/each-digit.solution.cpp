#include <array>
#include <iostream>

int main() {
    const std::array<int, 3> digits{0, 1, 7};
    std::array<std::array<int, 3>, 3> matrix{};
    for (auto& row : matrix) {
        for (int& cell : row) {
            std::cin >> cell;
        }
    }
    for (std::size_t k = 0; k < 3; ++k) {
        int row = 0;
        int column = 0;
        for (std::size_t j = 0; j < 3; ++j) {
            row += matrix[k][j];
            column += matrix[j][k];
        }
        std::cout << digits[k] << ": found " << matrix[k][k] << " of " << row << ", right " << matrix[k][k] << " of " << column << "\n";
    }
    return 0;
}
