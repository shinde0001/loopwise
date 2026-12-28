#include <array>
#include <iostream>
#include <vector>

int place_of(int digit) {
    return digit == 7 ? 2 : digit;
}

int main() {
    std::array<std::array<int, 3>, 3> matrix{};
    std::vector<int> y{1, 1, 7, 0, 1};
    std::vector<int> p{1, 7, 7, 0, 7};
    for (std::size_t i = 0; i < y.size(); ++i) {
        ++matrix[place_of(y[i])][place_of(p[i])];
    }
    for (const auto& row : matrix) {
        std::cout << row[0] << " " << row[1] << " " << row[2] << "\n";
    }
    return 0;
}
