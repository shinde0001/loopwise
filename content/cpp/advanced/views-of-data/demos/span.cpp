#include <array>
#include <iostream>
#include <span>
#include <vector>

int highest(std::span<const int> winds) {
    int top = 0;
    for (int w : winds) {
        if (w > top) {
            top = w;
        }
    }
    return top;
}

int main() {
    std::vector<int> today = {12, 30, 45, 28, 51, 20};
    std::array<int, 3> night = {8, 14, 9};
    std::span<const int> all = today;
    std::cout << highest(today) << " " << highest(night) << "\n";
    std::cout << highest(all.first(3)) << " " << highest(all.last(2)) << " " << highest(all.subspan(2, 2)) << "\n";
    return 0;
}
