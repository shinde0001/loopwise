#include <algorithm>
#include <cmath>
#include <iomanip>
#include <iostream>
#include <vector>

void show(std::vector<float> weights) {
    float biggest = 0.0f;
    for (float w : weights) {
        biggest = std::max(biggest, std::fabs(w));
    }
    float step = biggest / 127;
    std::cout << std::fixed << std::setprecision(3) << "step " << step << ":";
    for (float w : weights) {
        std::cout << " " << std::round(w / step) * step;
    }
    std::cout << "\n";
}

int main() {
    show({0.30f, -0.20f, 0.10f, 0.40f});
    show({0.30f, -0.20f, 0.10f, 40.0f});
    return 0;
}
