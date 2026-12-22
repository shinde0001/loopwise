#include <iostream>
#include <map>
#include <string>

int main() {
    std::map<std::string, int> count;
    std::string gate;
    while (std::cin >> gate) {
        count[gate]++;
    }
    for (const auto& [name, n] : count) {
        std::cout << name << ": " << n << "\n";
    }
    return 0;
}
