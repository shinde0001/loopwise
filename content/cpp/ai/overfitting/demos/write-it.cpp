#include <array>
#include <iomanip>
#include <iostream>

int main() {
    const std::array<int, 6> k{12, 8, 5, 3, 2, 1};
    const std::array<float, 6> training{10.89f, 4.34f, 2.27f, 1.29f, 0.91f, 0.00f};
    const std::array<float, 6> validation{10.23f, 4.19f, 1.75f, 1.46f, 1.83f, 3.16f};
    std::size_t best = 0;
    for (std::size_t i = 1; i < validation.size(); ++i) {
        if (validation[i] < validation[best]) {
            best = i;
        }
    }
    std::cout << std::fixed << std::setprecision(2);
    std::cout << "choose k = " << k[best] << ", validation " << validation[best] << "\n";
    std::cout << "its training loss is " << training[best] << "\n";
    return 0;
}
