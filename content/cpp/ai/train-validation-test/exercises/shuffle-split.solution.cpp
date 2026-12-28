#include <cstdint>
#include <iostream>
#include <utility>
#include <vector>

struct Random {
    std::uint32_t seed = 1;

    int below(int n) {
        seed = seed * 1103515245u + 12345u;
        return static_cast<int>((seed >> 16) & 0x7fff) % n;
    }
};

void show(const char* name, const std::vector<int>& order, int from, int to) {
    std::cout << name << ":";
    for (int i = from; i < to; ++i) {
        std::cout << " " << order[i];
    }
    std::cout << "\n";
}

// The user types the number of rides n (at least 1).
// Shuffle the numbers 0 to n-1 like this: for i from n-1 down to 1, swap the number at place i
// with the number at place random.below(i + 1).
// Then the first n * 60 / 100 numbers are for training, the next n * 20 / 100 for validation,
// and the rest for the test. Print the three parts with show.
int main() {
    int n = 0;
    std::cin >> n;
    std::vector<int> order;
    for (int i = 0; i < n; ++i) {
        order.push_back(i);
    }
    Random random;
    for (int i = n - 1; i > 0; --i) {
        std::swap(order[i], order[random.below(i + 1)]);
    }
    const int train = n * 60 / 100;
    const int validation = n * 20 / 100;
    show("train", order, 0, train);
    show("validation", order, train, train + validation);
    show("test", order, train + validation, n);
    return 0;
}
