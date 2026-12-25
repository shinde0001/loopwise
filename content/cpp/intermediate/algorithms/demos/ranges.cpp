#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> winds = {40, 55, 38, 67, 45};
    std::ranges::sort(winds);
    std::cout << std::ranges::count_if(winds, [](int w) { return w > 50; }) << " " << winds[0] << "\n";
    return 0;
}
