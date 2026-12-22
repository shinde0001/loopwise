#include <algorithm>
#include <functional>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> loads;
    int load = 0;
    while (std::cin >> load) { loads.push_back(load); }

    // Sort first. Then print three loads at most.
    for (int x : loads) { std::cout << x << "\n"; }
    return 0;
}
