#include <cmath>
#include <iomanip>
#include <iostream>
#include <vector>

int main() {
    std::vector<float> miss{3, -3, 2, -2};
    float with_sign = 0.0f;
    float without_sign = 0.0f;
    for (float m : miss) {
        with_sign += m;
        without_sign += std::abs(m);
    }
    std::cout << std::fixed << std::setprecision(2);
    std::cout << "mean with signs: " << with_sign / 4 << "\n";
    std::cout << "mean without signs: " << without_sign / 4 << "\n";
    return 0;
}
