#include <iostream>
#include <vector>

int main() {
    int cars = 0;
    int hours = 0;
    std::cin >> cars >> hours;
    std::vector<std::vector<int>> guests;
    for (int r = 0; r < cars; r++) {
        std::vector<int> row;
        for (int c = 0; c < hours; c++) {
            int n = 0;
            std::cin >> n;
            row.push_back(n);
        }
        guests.push_back(row);
    }

    for (std::size_t r = 0; r < guests.size(); r++) {
        int sum = 0;
        for (int n : guests[r]) { sum += n; }
        std::cout << "Car " << r + 1 << ": " << sum << "\n";
    }
    return 0;
}
