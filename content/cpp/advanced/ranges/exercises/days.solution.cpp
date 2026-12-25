#include <iostream>
#include <ranges>
#include <vector>

int main() {
    std::vector<int> winds;
    int w = 0;
    while (std::cin >> w) {
        winds.push_back(w);
    }
    int n = static_cast<int>(winds.size());
    auto strong_day = [&winds](int i) { return winds[i] > 40; };
    int count = 0;
    for (int i : std::views::iota(0, n) | std::views::filter(strong_day)) {
        std::cout << "day " << i + 1 << ": " << winds[i] << "\n";
        ++count;
    }
    std::cout << "strong days: " << count << "\n";
    return 0;
}
