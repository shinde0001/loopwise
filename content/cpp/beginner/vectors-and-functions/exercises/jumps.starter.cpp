#include <iostream>
#include <vector>

// Write the function jumps here.

int main() {
    std::vector<int> loads;
    int load = 0;
    while (std::cin >> load) { loads.push_back(load); }
    // Print the changes, then the number of loads.
    std::cout << loads.size() << "\n";
    return 0;
}
