#include <iostream>
#include <vector>

int main() {
    std::vector<std::vector<int>> guests = {
        {12, 30, 28},
        {8, 35, 31}};

    std::cout << "Car 2, hour 3: " << guests[1][2] << "\n";

    for (const auto& row : guests) {
        int sum = 0;
        for (int n : row) {
            std::cout << n << "\t";
            sum += n;
        }
        std::cout << "= " << sum << "\n";
    }
    return 0;
}
