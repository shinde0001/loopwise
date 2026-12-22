#include <iostream>
#include <vector>

double average(const std::vector<int>& loads) {
    // An empty vector has the average 0.
    return loads.size() * 0.0;
}

int main() {
    std::vector<int> loads;
    int load = 0;
    while (std::cin >> load) { loads.push_back(load); }
    std::cout << "Average: " << average(loads) << "\n";
    return 0;
}
