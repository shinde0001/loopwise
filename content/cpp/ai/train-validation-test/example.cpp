#include <array>
#include <cstdint>
#include <iomanip>
#include <iostream>
#include <string>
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
    const std::array<std::string, 3> label_names{"fine", "worn", "cracked"};
    const std::vector<int> labels{0, 0, 0, 1, 1, 1, 2, 2, 2, 2};
    const int train_size = 6;
    const int validation_size = 2;

    std::vector<int> order;
    for (int i = 0; i < static_cast<int>(labels.size()); ++i) {
        order.push_back(i);
    }
    Random random;
    for (int i = static_cast<int>(order.size()) - 1; i > 0; --i) {
        std::swap(order[i], order[random.below(i + 1)]);
    }

    for (int i = 0; i < static_cast<int>(order.size()); ++i) {
        const char* part = i < train_size ? "train" : i < train_size + validation_size ? "validation" : "test";
        std::cout << std::left << std::setw(10) << part << " ride " << order[i] << ", "
                  << label_names[labels[order[i]]] << "\n";
    }
    return 0;
}
