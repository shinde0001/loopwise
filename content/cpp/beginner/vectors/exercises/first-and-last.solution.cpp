#include <iostream>
#include <vector>

int main() {
    std::vector<int> loads;
    int load = 0;
    while (std::cin >> load) {
        loads.push_back(load);
    }
    if (loads.empty()) {
        std::cout << "No rides\n";
    } else {
        std::cout << "Rides: " << loads.size() << "\n";
        std::cout << "First: " << loads.front() << "\n";
        std::cout << "Last: " << loads.back() << "\n";
    }
    return 0;
}
