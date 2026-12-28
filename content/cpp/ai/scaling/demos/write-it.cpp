#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    const std::vector<double> guests{1000.0, 3000.0, 3000.0, 1000.0};
    const double low = *std::min_element(guests.begin(), guests.end());
    const double high = *std::max_element(guests.begin(), guests.end());
    for (double g : guests) {
        std::cout << g << " -> " << (g - low) / (high - low) << "\n";
    }
    return 0;
}
