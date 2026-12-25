#include <iostream>
#include <span>
#include <vector>

int average(std::span<const int> values) {
    if (values.empty()) {
        return 0;
    }
    int sum = 0;
    for (int v : values) {
        sum += v;
    }
    return sum / static_cast<int>(values.size());
}

int main() {
    std::vector<int> winds;
    int w = 0;
    while (std::cin >> w) {
        winds.push_back(w);
    }
    std::cout << winds.size() << " values\n";
    std::span<const int> all = winds;
    std::cout << "day: " << average(all) << "\n";
    if (all.size() >= 3) {
        std::cout << "last 3: " << average(all.last(3)) << "\n";
    }
    return 0;
}
