#include <iostream>
#include <vector>

double average(const std::vector<int>& loads) {
    if (loads.empty()) { return 0.0; }
    double sum = 0.0;
    for (int load : loads) { sum += load; }
    return sum / static_cast<double>(loads.size());
}

int main() {
    std::vector<int> loads;
    int load = 0;
    while (std::cin >> load) { loads.push_back(load); }
    std::cout << "Average: " << average(loads) << "\n";
    return 0;
}
