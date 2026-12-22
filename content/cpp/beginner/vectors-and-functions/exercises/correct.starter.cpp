#include <iostream>
#include <vector>

// Write the function correct here.

int main() {
    std::vector<int> loads;
    int load = 0;
    while (std::cin >> load) { loads.push_back(load); }
    // Call correct(loads, 10) here.

    for (int x : loads) { std::cout << x << " "; }
    std::cout << "\n";
    return 0;
}
