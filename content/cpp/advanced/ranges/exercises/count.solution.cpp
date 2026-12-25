#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> winds;
    int w = 0;
    while (std::cin >> w) {
        winds.push_back(w);
    }
    std::cout << "strong: " << std::ranges::count_if(winds, [](int x) { return x > 40; }) << "\n";
    if (winds.empty()) {
        std::cout << "highest: none\n";
    } else {
        std::cout << "highest: " << std::ranges::max(winds) << "\n";
    }
    return 0;
}
