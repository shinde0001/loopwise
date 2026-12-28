#include <array>
#include <iostream>
#include <vector>

int main() {
    const std::vector<int> towers{0, 0, 0, 0, 0, 0, 1, 1, 2};
    std::array<int, 3> counts{};
    for (int tower : towers) {
        ++counts[tower];
    }
    std::cout << "rides in total: " << towers.size() << "\n";
    std::cout << "valley " << counts[0] << ", middle " << counts[1] << ", summit " << counts[2] << "\n";
    return 0;
}
