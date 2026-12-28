#include <array>
#include <iomanip>
#include <iostream>

int main() {
    std::array<float, 4> x = {1.0f, 2.0f, 3.0f, 4.0f};
    std::array<float, 4> y = {3.0f, 5.0f, 7.0f, 9.0f};
    float weight = 0.0f;
    float bias = 6.0f;
    float plain = 0.0f;
    float squared = 0.0f;
    for (int i = 0; i < 4; i++) {
        float miss = weight * x[i] + bias - y[i];
        plain += miss;
        squared += miss * miss;
    }
    std::cout << std::fixed << std::setprecision(1);
    std::cout << "sum of the misses: " << plain << "\n";
    std::cout << "mean of the squares: " << squared / 4 << "\n";
    return 0;
}
