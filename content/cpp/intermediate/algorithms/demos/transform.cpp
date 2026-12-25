#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    std::vector<double> winds = {36, 72, 54};
    std::transform(winds.begin(), winds.end(), winds.begin(), [](double kmh) { return kmh / 3.6; });
    for (double w : winds) {
        std::cout << w << " m/s\n";
    }
    return 0;
}
