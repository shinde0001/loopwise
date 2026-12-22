#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> loads;
    int load = 0;
    while (std::cin >> load) { loads.push_back(load); }

    // Find the value in the middle.
    std::cout << "First: " << loads.size() << "\n";
    return 0;
}
