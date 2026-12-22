#include <iostream>
#include <map>
#include <string>
#include <vector>

int main() {
    std::vector<std::string> gates = {"valley", "summit", "valley", "valley"};
    std::map<std::string, int> count;
    for (const std::string& g : gates) {
        count[g]++;
    }
    for (const auto& [gate, n] : count) {
        std::cout << gate << ": " << n << "\n";
    }
    return 0;
}
