#include <array>
#include <iostream>
#include <string>

// The user types the number of rides n, then n pairs "label tower".
// Labels are fine, worn or cracked. Towers are valley, middle or summit.
// Print every pair of label and tower that nobody has, in this order:
// labels fine, worn, cracked; for each label the towers valley, middle, summit.
// Print one line like "nobody yet: cracked from summit" for each gap.
// If there is no gap, print "no gaps".
int main() {
    const std::array<std::string, 3> labels{"fine", "worn", "cracked"};
    const std::array<std::string, 3> towers{"valley", "middle", "summit"};
    std::array<std::array<int, 3>, 3> counts{};
    int n = 0;
    std::cin >> n;
    for (int i = 0; i < n; ++i) {
        std::string label;
        std::string tower;
        std::cin >> label >> tower;
        for (std::size_t l = 0; l < 3; ++l) {
            for (std::size_t t = 0; t < 3; ++t) {
                if (label == labels[l] && tower == towers[t]) {
                    ++counts[l][t];
                }
            }
        }
    }
    int gaps = 0;
    for (std::size_t l = 0; l < 3; ++l) {
        for (std::size_t t = 0; t < 3; ++t) {
            if (counts[l][t] == 0) {
                std::cout << "nobody yet: " << labels[l] << " from " << towers[t] << "\n";
                ++gaps;
            }
        }
    }
    if (gaps == 0) {
        std::cout << "no gaps\n";
    }
    return 0;
}
