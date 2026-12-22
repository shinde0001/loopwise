#include <iostream>
#include <vector>

int main() {
    std::vector<int> loads;
    int load = 0;
    while (std::cin >> load) {
        loads.push_back(load);
    }
    std::cout << "Stored: " << loads.size() << "\n";
    if (!loads.empty()) {
        std::cout << "Last: " << loads.back() << "\n";
    }
    return 0;
}
