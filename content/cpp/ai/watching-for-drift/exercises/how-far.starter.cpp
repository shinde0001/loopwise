#include <cmath>
#include <iomanip>
#include <iostream>

int main() {
    float usual = 0;
    float spread = 0;
    std::cin >> usual >> spread;
    float sum = 0;
    int n = 0;
    float value = 0;
    while (std::cin >> value) {
        sum += value;
        ++n;
    }
    if (n == 0) {
        std::cout << "no days\n";
        return 0;
    }
    float moved = sum / static_cast<float>(n) - usual;  // Not finished: this is only a difference.
    std::cout << std::fixed << std::setprecision(2) << "moved " << moved << ", "
              << (moved > 1.0f ? "strange" : "usual") << "\n";
    return 0;
}
