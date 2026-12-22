#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    const std::vector<int> loads = {540, 320, 610};
    std::vector<int> sorted = loads;
    std::sort(sorted.begin(), sorted.end());
    std::cout << "First ride: " << loads.front() << "\n";
    std::cout << "Lightest: " << sorted.front() << "\n";
    return 0;
}
