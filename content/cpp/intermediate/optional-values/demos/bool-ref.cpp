#include <algorithm>
#include <iostream>
#include <vector>

bool strongest(const std::vector<int>& winds, int& best) {
    if (winds.empty()) {
        return false;
    }
    best = *std::max_element(winds.begin(), winds.end());
    return true;
}

int main() {
    std::vector<int> winds = {35, 52, 40};
    int best = 0;
    if (strongest(winds, best)) {
        std::cout << "Strongest: " << best << " km/h\n";
    }
    return 0;
}
