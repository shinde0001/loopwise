#include <array>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> y{1, 1, 1, 7};
    std::vector<int> p{7, 7, 1, 7};
    std::array<std::array<int, 2>, 2> rows_true{};
    std::array<std::array<int, 2>, 2> rows_answer{};
    for (std::size_t i = 0; i < y.size(); ++i) {
        int t = y[i] == 7;
        int a = p[i] == 7;
        ++rows_true[t][a];
        ++rows_answer[a][t];
    }
    std::cout << "rows = true digit:  " << rows_true[0][0] << " " << rows_true[0][1] << " / " << rows_true[1][0] << " " << rows_true[1][1] << "\n";
    std::cout << "rows = the answer:  " << rows_answer[0][0] << " " << rows_answer[0][1] << " / " << rows_answer[1][0] << " " << rows_answer[1][1] << "\n";
    return 0;
}
