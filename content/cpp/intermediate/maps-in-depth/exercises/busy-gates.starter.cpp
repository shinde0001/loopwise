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
    std::cout << scans.size() << " gates\n";
    return 0;
}
