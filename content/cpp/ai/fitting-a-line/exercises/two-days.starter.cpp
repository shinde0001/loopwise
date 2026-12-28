#include <cmath>
#include <iomanip>
#include <iostream>

int main() {
    float x1 = 0.0f;
    float y1 = 0.0f;
    float x2 = 0.0f;
    float y2 = 0.0f;
    std::cin >> x1 >> y1 >> x2 >> y2;
    if (std::fabs(x2 - x1) < 0.001f) {
        std::cout << "not enough\n";
        return 0;
    }
    float weight = 0.0f;  // The growth of y for each 1 of x.
    float bias = 0.0f;  // What is missing on the first day.
    std::cout << std::fixed << std::setprecision(2);
    std::cout << "weight " << weight << " bias " << bias << "\n";
    return 0;
}
