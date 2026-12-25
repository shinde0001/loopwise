#include <iostream>
#include <vector>

void grow(std::vector<std::vector<int>>& buckets) {
    std::vector<std::vector<int>> bigger(buckets.size() * 2);
    for (const auto& bucket : buckets) {
        for (int x : bucket) {
            bigger[x % bigger.size()].push_back(x);
        }
    }
    buckets = bigger;
}

int main() {
    std::vector<std::vector<int>> buckets(4);
    std::size_t items = 0;
    int b = 0;
    while (std::cin >> b) {
        if (items + 1 > buckets.size()) {
            grow(buckets);
        }
        buckets[b % buckets.size()].push_back(b);
        ++items;
    }
    std::size_t longest = 0;
    for (const auto& bucket : buckets) {
        if (bucket.size() > longest) {
            longest = bucket.size();
        }
    }
    std::cout << "buckets: " << buckets.size() << "\n";
    std::cout << "longest: " << longest << "\n";
    return 0;
}
