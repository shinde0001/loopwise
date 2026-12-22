#include <iostream>
#include <vector>

std::vector<int> readLoads() {
    std::vector<int> loads;
    int load = 0;
    while (std::cin >> load) { loads.push_back(load); }
    return loads;
}

void print(const std::vector<int>& loads) {
    for (int load : loads) { std::cout << load << " "; }
    std::cout << "\n";
}

int main() {
    const std::vector<int> day = readLoads();
    print(day);
    return 0;
}
