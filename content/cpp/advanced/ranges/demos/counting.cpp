#include <iostream>
#include <ranges>
#include <vector>

int main() {
    std::vector<int> winds = {12, 45, 30, 52};
    for (int day : std::views::iota(1, 4)) {
        std::cout << "day " << day << "\n";
    }
    for (int w : winds | std::views::reverse) {
        std::cout << "back: " << w << "\n";
    }
    for (int w : winds | std::views::drop(1) | std::views::take(2)) {
        std::cout << "middle: " << w << "\n";
    }
    return 0;
}
