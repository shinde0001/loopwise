#include <iostream>
#include <ranges>
#include <vector>

int main() {
    std::vector<int> winds;
    int w = 0;
    while (std::cin >> w) {
        winds.push_back(w);
    }
    auto report = winds
        | std::views::filter([](int x) { return x > 40; })
        | std::views::transform([](int x) { return x * 36 / 10; })
        | std::views::take(3);
    bool any = false;
    for (int k : report) {
        std::cout << k << " km/h\n";
        any = true;
    }
    if (!any) {
        std::cout << "no strong wind\n";
    }
    return 0;
}
