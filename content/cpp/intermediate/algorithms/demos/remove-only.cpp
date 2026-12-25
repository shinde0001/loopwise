#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> winds = {40, -1, 55, -1, 60};
    std::remove_if(winds.begin(), winds.end(), [](int w) { return w < 0; });
    std::cout << "Readings: " << winds.size() << "\n";
    return 0;
}
