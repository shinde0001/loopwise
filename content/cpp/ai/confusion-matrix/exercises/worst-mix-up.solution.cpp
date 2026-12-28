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
    std::size_t true_place = 0;
    std::size_t answer_place = 1;
    for (std::size_t row = 0; row < 3; ++row) {
        for (std::size_t column = 0; column < 3; ++column) {
            if (row != column && matrix[row][column] > matrix[true_place][answer_place]) {
                true_place = row;
                answer_place = column;
            }
        }
    }
    if (matrix[true_place][answer_place] == 0) {
        std::cout << "No mistakes\n";
    } else {
        std::cout << digits[true_place] << " read as " << digits[answer_place] << ": " << matrix[true_place][answer_place] << " times\n";
    }
    return 0;
}
