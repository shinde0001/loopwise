#include <iomanip>
#include <iostream>
#include <vector>

int main() {
    const std::vector<float> rates = {0.01f, 0.1f, 0.6f};
    std::cout << std::fixed << std::setprecision(2);
    for (float rate : rates) {
        float weight = 0;
        std::cout << "rate " << rate << ":";
        for (int e = 0; e < 4; ++e) {
            float error = weight * 2 - 4;
            float slope = 2 * error * 2;
            weight = weight - rate * slope;
            std::cout << " " << weight;
        }
        std::cout << "\n";
    }
    return 0;
}
