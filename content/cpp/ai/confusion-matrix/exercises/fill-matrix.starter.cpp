#include <array>
#include <iostream>

int place_of(int digit) {
    return digit == 7 ? 2 : digit;
}

int main() {
    std::array<std::array<int, 3>, 3> matrix{};
    int n = 0;
    std::cin >> n;
    for (int i = 0; i < n; ++i) {
        int y = 0;
        int p = 0;
        std::cin >> y >> p;
        // Add 1 to the right cell: the row is the true digit, the column is the answer.
        (void)place_of;
    }
    for (const auto& row : matrix) {
        std::cout << row[0] << " " << row[1] << " " << row[2] << "\n";
    }
    return 0;
}
