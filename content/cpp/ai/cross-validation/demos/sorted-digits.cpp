#include <array>
#include <cstdlib>
#include <iostream>

constexpr int pictures = 12;
constexpr int parts = 3;

const std::array<int, pictures> ink{12, 11, 13, 12, 5, 6, 6, 5, 9, 8, 9, 8};
const std::array<int, pictures> y{0, 0, 0, 0, 1, 1, 1, 1, 7, 7, 7, 7};

int count_right(bool blocks) {
    int right = 0;
    for (int i = 0; i < pictures; ++i) {
        int my_part = blocks ? i / 4 : i % parts;
        int best = -1;
        for (int j = 0; j < pictures; ++j) {
            int part = blocks ? j / 4 : j % parts;
            if (part != my_part && (best < 0 || std::abs(ink[j] - ink[i]) < std::abs(ink[best] - ink[i]))) {
                best = j;
            }
        }
        right += y[best] == y[i];
    }
    return right;
}

int main() {
    std::cout << "cut into blocks:  " << count_right(true) << " of " << pictures << " right\n";
    std::cout << "dealt like cards: " << count_right(false) << " of " << pictures << " right\n";
    return 0;
}
