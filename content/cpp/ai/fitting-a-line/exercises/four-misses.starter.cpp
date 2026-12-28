#include <array>
#include <iomanip>
#include <iostream>

int main() {
    std::array<float, 4> x = {1.0f, 2.0f, 3.0f, 4.0f};
    std::array<float, 4> y = {3.0f, 5.0f, 7.0f, 9.0f};
    float weight = 0.0f;
    float bias = 0.0f;
    std::cin >> weight >> bias;
    (void)y;  // Remove this line when you use y.
    std::cout << std::fixed << std::setprecision(2) << std::showpos;
    for (int i = 0; i < 4; i++) {
        float p = weight * x[i] + bias;
    float miss = p;  // This is not a miss yet.
        std::cout << miss << "\n";
    }
    return 0;
}
