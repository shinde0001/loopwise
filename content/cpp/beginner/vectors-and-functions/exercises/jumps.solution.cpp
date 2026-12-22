#include <iostream>
#include <vector>

std::vector<int> jumps(const std::vector<int>& loads) {
    std::vector<int> result;
    for (std::size_t i = 1; i < loads.size(); i++) {
        result.push_back(loads[i] - loads[i - 1]);
    }
    return result;
}

int main() {
    std::vector<int> loads;
    int load = 0;
    while (std::cin >> load) { loads.push_back(load); }
    const std::vector<int> changes = jumps(loads);
    std::cout << "Changes: " << changes.size() << "\n";
    for (int c : changes) { std::cout << c << "\n"; }
    return 0;
}
