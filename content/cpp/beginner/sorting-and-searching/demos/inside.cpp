#include <iostream>
#include <vector>

int findLoad(const std::vector<int>& loads, int wanted) {
    for (std::size_t i = 0; i < loads.size(); i++) {
        if (loads[i] == wanted) { return static_cast<int>(i); }
    }
    return -1;
}

int main() {
    std::vector<int> day = {540, 320, 610, 480};
    std::cout << findLoad(day, 610) << "\n";
    std::cout << findLoad(day, 75) << "\n";
    return 0;
}
