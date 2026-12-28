#include <cmath>
#include <iomanip>
#include <iostream>
#include <vector>

int main() {
    float threshold = 0;
    int n = 0;
    std::cin >> threshold >> n;
    std::vector<float> weights(n);
    int zeroed = 0;
    for (float& w : weights) {
        std::cin >> w;
        // Set w to 0 when it is smaller than the threshold (look at its size, not its sign), and count it.
    }
    std::cout << "zeroed " << zeroed << " of " << n << "\n" << std::fixed << std::setprecision(2);
    for (int i = 0; i < n; i++) {
        std::cout << (i > 0 ? " " : "") << weights[i];
    }
    std::cout << "\n";
    return 0;
}
