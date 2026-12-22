#include <iostream>
#include <vector>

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

    // 0 is a free seat, 1 is a taken one.
    std::cout << seats.size() << " rows\n";
    return 0;
}
