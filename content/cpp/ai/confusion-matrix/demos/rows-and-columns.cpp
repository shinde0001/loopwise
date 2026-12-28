#include <array>
#include <iomanip>
#include <iostream>

int main() {
    const std::array<int, 3> digits{0, 1, 7};
    const std::array<std::array<int, 3>, 3> matrix{{{3, 0, 1}, {0, 3, 1}, {0, 0, 4}}};
    int right = 0;
    int all = 0;
    for (std::size_t k = 0; k < 3; ++k) {
        int row = 0;
        int column = 0;
        for (std::size_t j = 0; j < 3; ++j) {
            row += matrix[k][j];
            column += matrix[j][k];
        }
        std::cout << digits[k] << ": found " << matrix[k][k] << " of " << row
                  << ", answer right " << matrix[k][k] << " of " << column << "\n";
        right += matrix[k][k];
        all += row;
    }
    std::cout << std::fixed << std::setprecision(2);
    std::cout << "accuracy " << right << " of " << all << " = " << static_cast<float>(right) / all << "\n";
    return 0;
}
