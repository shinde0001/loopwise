#include <iostream>
#include <vector>

int main() {
    std::vector<std::vector<int>> plan(3, std::vector<int>(4, 0));
    plan[0][3] = 1;
    plan[2][1] = 1;
    for (const auto& row : plan) {
        for (int seat : row) { std::cout << seat << " "; }
        std::cout << "\n";
    }
    return 0;
}
