#include <array>
#include <cstdint>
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

// The user types n (at least 1), then the labels of n rides: fine, worn or cracked.
// The shuffle and the sizes are ready: 60 percent train, 20 percent validation, the rest test.
// For each part, print the count of each label, like "train: fine 2, worn 3, cracked 1".
// Then, for each part and each label with a count of 0, print "warning: test has no fine"
// (parts in the order train, validation, test; labels in the order fine, worn, cracked).
int main() {
    const std::array<std::string, 3> names{"fine", "worn", "cracked"};
    int n = 0;
    std::cin >> n;
    std::vector<int> labels(n);
    for (int& label : labels) {
        std::string word;
        std::cin >> word;
        for (int k = 0; k < 3; ++k) {
            if (word == names[k]) {
                label = k;
            }
        }
    }
    std::vector<int> order;
    for (int i = 0; i < n; ++i) {
        order.push_back(i);
    }
    Random random;
    for (int i = n - 1; i > 0; --i) {
        std::swap(order[i], order[random.below(i + 1)]);
    }
    const std::array<std::string, 3> parts{"train", "validation", "test"};
    const std::array<int, 4> borders{0, n * 60 / 100, n * 60 / 100 + n * 20 / 100, n};
    std::vector<std::string> warnings;
    for (int p = 0; p < 3; ++p) {
        std::array<int, 3> counts{};
        for (int i = borders[p]; i < borders[p + 1]; ++i) {
            ++counts[labels[order[i]]];
        }
        std::cout << parts[p] << ":";
        for (int k = 0; k < 3; ++k) {
            std::cout << (k == 0 ? " " : ", ") << names[k] << " " << counts[k];
            if (counts[k] == 0) {
                warnings.push_back("warning: " + parts[p] + " has no " + names[k]);
            }
        }
        std::cout << "\n";
    }
    for (const std::string& w : warnings) {
        std::cout << w << "\n";
    }
    return 0;
}
