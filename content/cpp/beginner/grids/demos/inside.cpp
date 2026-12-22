#include <iostream>
#include <vector>

int main() {
    std::vector<std::vector<int>> guests = {{12, 30}, {8, 35}, {10, 22}};
    for (std::size_t c = 0; c < guests[0].size(); c++) {
        int sum = 0;
        for (std::size_t r = 0; r < guests.size(); r++) {
            sum += guests[r][c];
        }
        std::cout << "Hour " << c << ": " << sum << "\n";
    }
    return 0;
}
