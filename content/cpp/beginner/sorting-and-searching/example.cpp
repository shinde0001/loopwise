#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> loads = {540, 320, 610, 320};
    std::cout << "320 appears " << std::count(loads.begin(), loads.end(), 320) << " times\n";

    std::sort(loads.begin(), loads.end());
    for (int load : loads) { std::cout << load << " "; }
    std::cout << "\n";

    auto place = std::find(loads.begin(), loads.end(), 610);
    if (place != loads.end()) {
        std::cout << "610 is at position " << place - loads.begin() << "\n";
    }
    return 0;
}
