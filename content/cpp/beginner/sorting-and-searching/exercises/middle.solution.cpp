#include <algorithm>
#include <iostream>
#include <vector>

// The parameter is a copy on purpose: sorting must not change the list of the day.
double middle(std::vector<int> loads) {
    std::sort(loads.begin(), loads.end());
    const std::size_t half = loads.size() / 2;
    if (loads.size() % 2 == 1) { return loads[half]; }
    return (loads[half - 1] + loads[half]) / 2.0;
}

int main() {
    std::vector<int> loads;
    int load = 0;
    while (std::cin >> load) { loads.push_back(load); }

    if (loads.empty()) {
        std::cout << "No rides\n";
        return 0;
    }
    std::cout << "First: " << loads.front() << "\n";
    std::cout << "Middle: " << middle(loads) << "\n";
    return 0;
}
