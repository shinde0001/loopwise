#include <array>
#include <iostream>

int main() {
    const std::array<std::array<int, 4>, 3> train = {{{1, 0, 0, 1}, {0, 1, 1, 0}, {1, 1, 1, 0}}};
    const std::array<int, 3> labels = {0, 1, 7};
    const std::array<int, 4> fresh = {1, 0, 1, 0};
    int smallest = 5;
    int answer = -1;
    for (int r = 0; r < 3; r++) {
        int difference = 0;
        for (int i = 0; i < 4; i++) {
            difference += train[r][i] != fresh[i];
        }
        if (difference < smallest) {
            smallest = difference;
            answer = labels[r];
        }
    }
    std::cout << "difference " << smallest << ", answer " << answer << "\n";
    return 0;
}
