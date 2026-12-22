#include <iostream>
#include <map>
#include <string>

int main() {
    std::map<std::string, int> total;
    std::string gate;
    int guests = 0;
    while (std::cin >> gate >> guests) {
        total[gate] += guests;
    }
    std::string best;
    int most = -1;
    for (const auto& [name, n] : total) {
        if (n > most) {
            best = name;
            most = n;
        }
    }
    if (total.empty()) {
        std::cout << "No guests\n";
    } else {
        std::cout << best << ": " << most << "\n";
    }
    return 0;
}
