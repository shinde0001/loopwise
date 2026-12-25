#include <algorithm>
#include <iostream>
#include <string>
#include <unordered_map>
#include <vector>

int main() {
    std::unordered_map<std::string, int> rides;
    for (std::string gate : {"North", "Lake", "North", "Valley", "North", "Lake"}) {
        rides[gate]++;
    }
    std::vector<std::string> names;
    for (const auto& [gate, n] : rides) {
        names.push_back(gate);
    }
    std::sort(names.begin(), names.end());
    for (const std::string& gate : names) {
        std::cout << gate << ": " << rides.at(gate) << "\n";
    }
    return 0;
}
