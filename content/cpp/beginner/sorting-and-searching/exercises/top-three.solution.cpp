#include <algorithm>
#include <functional>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> loads;
    int load = 0;
    while (std::cin >> load) { loads.push_back(load); }

    std::sort(loads.begin(), loads.end(), std::greater<int>());
    for (std::size_t i = 0; i < loads.size() && i < 3; i++) {
        std::cout << loads[i] << "\n";
    }
    return 0;
}
