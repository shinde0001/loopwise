#include <iostream>
#include <vector>

int main() {
    std::vector<int> guests;
    int n = 0;
    while (std::cin >> n) {
        guests.push_back(n);
    }

    if (guests.empty()) {
        std::cout << "No data\n";
        return 0;
    }
    std::size_t best = 0;
    for (std::size_t i = 1; i < guests.size(); i++) {
        if (guests[i] > guests[best]) { best = i; }
    }
    std::cout << "Busiest hour: " << best + 8 << " with " << guests[best] << " guests\n";
    return 0;
}
