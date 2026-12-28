#include <iostream>
#include <vector>

int main() {
    std::vector<std::vector<int>> matrix(3, std::vector<int>(3, 0));
    std::vector<int> y{0, 1, 7};
    std::vector<int> p{0, 7, 7};
    for (std::size_t i = 0; i < y.size(); ++i) {
        ++matrix[y[i]][p[i]];
    }
    std::cout << matrix[0][0] << "\n";
    return 0;
}
