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

int main() {
    std::vector<int> order{0, 1, 2, 3, 4, 5, 6, 7};
    Random random;
    for (int i = static_cast<int>(order.size()) - 1; i > 0; --i) {
        std::swap(order[i], order[random.below(i + 1)]);
    }
    for (std::size_t i = 0; i < order.size(); ++i) {
        std::cout << (i == 0 ? "" : " ") << order[i];
    }
    std::cout << "\n";
    return 0;
}
