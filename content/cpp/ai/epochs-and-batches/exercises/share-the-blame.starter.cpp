#include <array>
#include <iomanip>
#include <iostream>

int main() {
    float x = 0.0f;
    float hidden = 0.0f;
    std::array<float, 2> weights = {0.0f, 0.0f};
    std::array<float, 2> p = {0.0f, 0.0f};
    std::array<float, 2> y = {1.0f, 0.0f};
    std::cin >> x >> hidden >> weights[0] >> weights[1] >> p[0] >> p[1];
    float sum = 0.0f;
    std::cout << std::fixed << std::setprecision(3);
    for (int i = 0; i < 2; i++) {
        float blame = 2 * (p[i] - y[i]) / 2 * p[i] * (1 - p[i]);
        std::cout << "output " << i << " blame " << blame << "\n";
        sum += blame;  // Does every output send back the same share?
    }
    float hidden_blame = sum;  // One factor is missing here.
    std::cout << "hidden blame " << hidden_blame << "\n";
    std::cout << "hidden weight slope " << hidden_blame * x << "\n";
    return 0;
}
