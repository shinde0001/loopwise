#include <iostream>
#include <ranges>
#include <vector>

int main() {
    std::vector<int> winds = {50, 12, 61, 44, 9, 70};
    auto calm = [](int w) { return w < 20; };
    for (int w : winds | std::views::filter(calm)) {
        std::cout << "calm: " << w << "\n";
    }
    auto storm = winds
        | std::views::filter([](int w) { return w > 60; })
        | std::views::transform([](int w) { return w * 36 / 10; });
    for (int k : storm) {
        std::cout << "storm: " << k << " km/h\n";
    }
    return 0;
}
