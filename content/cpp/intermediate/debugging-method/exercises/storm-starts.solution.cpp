#include <iostream>
#include <vector>

// A storm starts in an hour with 60 or more, when the hour before had less, or when it is the first hour.
int main() {
    std::vector<int> wind;
    int n = 0;
    while (std::cin >> n) {
        wind.push_back(n);
    }
    int storms = 0;
    for (std::size_t i = 0; i < wind.size(); i++) {
        if (wind[i] >= 60 && (i == 0 || wind[i - 1] < 60)) {
            std::cout << "storm at hour " << i << "\n";
            storms++;
        }
    }
    std::cout << "storms: " << storms << "\n";
    return 0;
}
