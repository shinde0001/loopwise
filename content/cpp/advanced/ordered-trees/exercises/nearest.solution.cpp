#include <iostream>
#include <iterator>
#include <set>

int main() {
    int wanted = 0;
    std::cin >> wanted;
    std::set<int> readings;
    int r = 0;
    while (std::cin >> r) {
        readings.insert(r);
    }
    if (readings.empty()) {
        std::cout << "no readings\n";
        return 0;
    }
    auto above = readings.lower_bound(wanted);
    int best = 0;
    if (above == readings.end()) {
        best = *std::prev(above);
    } else if (above == readings.begin()) {
        best = *above;
    } else {
        int below = *std::prev(above);
        best = (wanted - below <= *above - wanted) ? below : *above;
    }
    std::cout << "nearest: " << best << "\n";
    return 0;
}
