#include <iostream>
#include <vector>

int main() {
    std::vector<int> passes = {120, 340, 560, 780, 900, 1110};
    std::size_t count = 10;
    std::vector<std::vector<int>> buckets(count);
    for (int p : passes) {
        buckets[p % count].push_back(p);
    }
    for (std::size_t i = 0; i < count; ++i) {
        std::cout << i << ":";
        for (int p : buckets[i]) {
            std::cout << " " << p;
        }
        std::cout << "\n";
    }
    return 0;
}
