#include <algorithm>
#include <iostream>
#include <ranges>
#include <vector>

int main() {
    std::vector<int> winds = {12, 45, 30, 52, 41, 8, 60, 47};
    auto strong = [](int w) { return w > 40; };
    auto to_kmh = [](int w) { return w * 36 / 10; };
    auto report = winds
        | std::views::filter(strong)
        | std::views::transform(to_kmh)
        | std::views::take(3);
    for (int k : report) {
        std::cout << k << " km/h\n";
    }
    std::cout << "strong values: " << std::ranges::count_if(winds, strong) << "\n";
    return 0;
}
