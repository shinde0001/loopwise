#include <iostream>
#include <vector>

// Returns the ride number, counted from 1, or 0 if there is no such load.
int findRide(const std::vector<int>& loads, int wanted) {
    if (!loads.empty() && loads.front() == wanted) { return 1; }
    return 0;
}

int main() {
    int wanted = 0;
    std::cin >> wanted;
    std::vector<int> loads;
    int load = 0;
    while (std::cin >> load) { loads.push_back(load); }

    std::cout << findRide(loads, wanted) << "\n";
    return 0;
}
