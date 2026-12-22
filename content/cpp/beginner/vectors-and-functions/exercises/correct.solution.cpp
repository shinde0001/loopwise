#include <iostream>
#include <vector>

void correct(std::vector<int>& loads, int by) {
    for (int& load : loads) {
        load -= by;
        if (load < 0) { load = 0; }
    }
}

int main() {
    std::vector<int> loads;
    int load = 0;
    while (std::cin >> load) { loads.push_back(load); }
    correct(loads, 10);
    for (int x : loads) { std::cout << x << " "; }
    std::cout << "\n";
    return 0;
}
