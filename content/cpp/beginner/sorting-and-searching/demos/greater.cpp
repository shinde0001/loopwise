#include <algorithm>
#include <functional>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> loads = {540, 320, 610, 480};
    std::sort(loads.begin(), loads.end(), std::greater<int>());
    for (int load : loads) { std::cout << load << " "; }
    std::cout << "\n";
    return 0;
}
