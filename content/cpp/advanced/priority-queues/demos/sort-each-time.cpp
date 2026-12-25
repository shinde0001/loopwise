#include <algorithm>
#include <iostream>
#include <queue>
#include <vector>

long long compared = 0;

struct CountedLess {
    bool operator()(int a, int b) const {
        ++compared;
        return a < b;
    }
};

int main() {
    std::vector<int> list;
    for (int i = 0; i < 1000; ++i) {
        list.push_back((i * 37) % 1000);
        std::sort(list.begin(), list.end(), CountedLess{});
    }
    long long sorting = compared;
    compared = 0;
    std::priority_queue<int, std::vector<int>, CountedLess> queue;
    for (int i = 0; i < 1000; ++i) {
        queue.push((i * 37) % 1000);
    }
    std::cout << "Most urgent: " << list.back() << " and " << queue.top() << "\n";
    std::cout << "Sorting after each repair: " << sorting << " comparisons\n";
    std::cout << "Priority queue: " << compared << " comparisons\n";
    return 0;
}
