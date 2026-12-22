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

    int bestHour = 0;
    int bestSum = -1;
    for (int c = 0; c < hours; c++) {
        int sum = 0;
        for (const auto& row : guests) { sum += row.at(c); }
        if (sum > bestSum) {
            bestSum = sum;
            bestHour = c;
        }
    }
    std::cout << "Busiest hour: " << bestHour + 8 << " with " << bestSum << " guests\n";
    return 0;
}
