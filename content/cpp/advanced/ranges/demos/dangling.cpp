#include <iostream>
#include <ranges>
#include <vector>

auto strong_winds(const std::vector<int>& winds) {
    return winds | std::views::filter([](int w) { return w > 40; });
}

int main() {
    auto report = strong_winds(std::vector<int>{12, 45, 30, 52});
    for (int w : report) {
        std::cout << w << "\n";
    }
    return 0;
}
