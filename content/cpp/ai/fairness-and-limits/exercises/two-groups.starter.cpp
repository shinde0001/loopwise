#include <array>
#include <iomanip>
#include <iostream>

int main() {
    std::array<int, 2> cards = {0, 0};
    std::array<int, 2> right = {0, 0};
    int group = 0;
    int ok = 0;
    while (std::cin >> group >> ok) {
        if (group < 0 || group > 1) {
            continue;
        }
        ++cards[0];  // Not finished: every card lands in group 0.
        right[0] += ok;
    }
    std::cout << std::fixed << std::setprecision(1);
    for (int g = 0; g < 2; ++g) {
        if (cards[g] == 0) {
            std::cout << "group " << g << ": no cards\n";
        } else {
            std::cout << "group " << g << ": " << right[g] << " of " << cards[g] << ", "
                      << 100.0 * right[g] / cards[g] << " percent\n";
        }
    }
    return 0;
}
