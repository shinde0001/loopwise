#include <iostream>
#include <vector>

// Prints the first pair of free seats and returns true, or returns false.
bool showPair(const std::vector<std::vector<int>>& seats) {
    for (std::size_t r = 0; r < seats.size(); r++) {
        for (std::size_t c = 1; c < seats[r].size(); c++) {
            if (seats[r][c - 1] == 0 && seats[r][c] == 0) {
                std::cout << "Row " << r + 1 << ", seats " << c << " and " << c + 1 << "\n";
                return true;
            }
        }
    }
    return false;
}

int main() {
    int rows = 0;
    int places = 0;
    std::cin >> rows >> places;
    std::vector<std::vector<int>> seats;
    for (int r = 0; r < rows; r++) {
        std::vector<int> row;
        for (int c = 0; c < places; c++) {
            int n = 0;
            std::cin >> n;
            row.push_back(n);
        }
        seats.push_back(row);
    }

    if (!showPair(seats)) { std::cout << "No two seats\n"; }
    return 0;
}
