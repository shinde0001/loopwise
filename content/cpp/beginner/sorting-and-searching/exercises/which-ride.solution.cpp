#include <iostream>
#include <vector>

// Returns the ride number, counted from 1, or 0 if there is no such load.
int findRide(const std::vector<int>& loads, int wanted) {
    for (std::size_t i = 0; i < loads.size(); i++) {
        if (loads[i] == wanted) { return static_cast<int>(i) + 1; }
    }
    return 0;
}

int main() {
    int wanted = 0;
    std::cin >> wanted;
    std::vector<int> loads;
    int load = 0;
    while (std::cin >> load) { loads.push_back(load); }

    const int ride = findRide(loads, wanted);
    if (ride == 0) {
        std::cout << "Not found\n";
    } else {
        std::cout << "Ride " << ride << "\n";
    }
    return 0;
}
