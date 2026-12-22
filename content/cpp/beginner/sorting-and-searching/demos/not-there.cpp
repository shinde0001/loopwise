#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> loads = {540, 320, 610};
    auto place = std::find(loads.begin(), loads.end(), 75);
    std::cout << "Found: " << *place << "\n";
    return 0;
}
