#include <algorithm>
#include <iostream>
#include <string>
#include <unordered_map>
#include <utility>
#include <vector>

int main() {
    std::unordered_map<std::string, int> scans;
    std::string gate;
    while (std::cin >> gate) {
        scans[gate]++;
    }
    std::vector<std::pair<std::string, int>> list(scans.begin(), scans.end());
    std::sort(list.begin(), list.end(), [](const std::pair<std::string, int>& a, const std::pair<std::string, int>& b) {
        if (a.second != b.second) {
            return a.second > b.second;
        }
        return a.first < b.first;
    });
    for (const auto& [name, n] : list) {
        std::cout << name << " " << n << "\n";
    }
    return 0;
}
