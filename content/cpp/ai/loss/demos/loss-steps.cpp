#include <array>
#include <iomanip>
#include <iostream>

int main() {
    std::array<float, 4> x = {1.0f, 2.0f, 3.0f, 4.0f};
    std::array<float, 4> y = {3.0f, 5.0f, 7.0f, 9.0f};
    float weight = 0.0f;
    float bias = 0.0f;
    float sum = 0.0f;
    std::cout << std::fixed << std::setprecision(0);
    for (int i = 0; i < 4; i++) {
        float miss = weight * x[i] + bias - y[i];
        sum += miss * miss;
        std::cout << "miss " << miss << ", squared " << miss * miss << ", sum " << sum << "\n";
    }
    float loss = sum / 4;
    std::cout << std::setprecision(2) << "loss " << loss << "\n";
    return 0;
}
