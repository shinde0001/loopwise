#include <iostream>
#include <vector>

int main() {
    std::vector<std::vector<int>> guests = {{12, 30}, {8, 35}};
    for (auto row : guests) {
        row[0] = 0;
    }
    std::cout << guests[0][0] << " " << guests[1][0] << "\n";
    return 0;
}
