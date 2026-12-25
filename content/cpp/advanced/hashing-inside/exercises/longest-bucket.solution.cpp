#include <iostream>
#include <vector>

int main() {
    std::size_t count = 1;
    std::cin >> count;
    std::vector<std::vector<int>> buckets(count);
    int b = 0;
    while (std::cin >> b) {
        buckets[b % count].push_back(b);
    }
    std::size_t best = 0;
    for (std::size_t i = 1; i < count; ++i) {
        if (buckets[i].size() > buckets[best].size()) {
            best = i;
        }
    }
    std::cout << "longest: bucket " << best << " with " << buckets[best].size() << "\n";
    return 0;
}
