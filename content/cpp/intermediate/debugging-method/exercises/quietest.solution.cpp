#include <iostream>
#include <vector>

// The three hours in a row with the smallest total wind. The earliest one wins a tie.
int main() {
    std::vector<int> wind;
    int n = 0;
    while (std::cin >> n) {
        wind.push_back(n);
    }
    bool found = false;
    std::size_t start = 0;
    int best = 0;
    for (std::size_t i = 0; i + 3 <= wind.size(); i++) {
        int total = wind[i] + wind[i + 1] + wind[i + 2];
        if (!found || total < best) {
            found = true;
            start = i;
            best = total;
        }
    }
    if (found) {
        std::cout << "quietest: hours " << start << " to " << start + 2 << ", total " << best << "\n";
    } else {
        std::cout << "quietest: none\n";
    }
    return 0;
}
