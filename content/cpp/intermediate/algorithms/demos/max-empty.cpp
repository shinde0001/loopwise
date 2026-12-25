#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> winds;
    auto most = std::max_element(winds.begin(), winds.end());
    std::cout << *most << "\n";
    return 0;
}
