#include <iostream>
#include <vector>

int main() {
    std::vector<int> loads;
    int n = 0;
    while (std::cin >> n) {
        loads.push_back(n);
    }

    if (loads.empty()) {
        std::cout << "Above average: 0\n";
        return 0;
    }
    double total = 0;
    for (int load : loads) {
        total += load;
    }
    const double average = total / static_cast<double>(loads.size());
    int above = 0;
    for (int load : loads) {
        if (load > average) { above++; }
    }
    std::cout << "Above average: " << above << "\n";
    return 0;
}
