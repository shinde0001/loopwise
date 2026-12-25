#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> winds = {12, 45, 30, 52, 41};
    std::ranges::sort(winds);
    std::cout << winds.front() << " to " << winds.back() << "\n";
    auto found = std::ranges::find(winds, 30);
    std::cout << "30 found: " << (found != winds.end()) << "\n";
    std::cout << "highest: " << std::ranges::max(winds) << "\n";
    std::cout << "above 40: " << std::ranges::count_if(winds, [](int w) { return w > 40; }) << "\n";
    return 0;
}
