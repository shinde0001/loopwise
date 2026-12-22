#include <iostream>
#include <vector>

int main() {
    std::vector<int> loads;
    int entry = 0;
    while (std::cin >> entry) {
        if (entry != 0) {
            loads.push_back(entry);
        } else if (!loads.empty()) {
            loads.pop_back();
        }
    }
    std::cout << "Rides: " << loads.size() << "\n";
    if (!loads.empty()) {
        std::cout << "Last: " << loads.back() << "\n";
    }
    return 0;
}
