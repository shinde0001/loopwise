#include <array>
#include <iomanip>
#include <iostream>

int main() {
    float weight = 2.0f;
    float bias = 1.0f;
    std::array<float, 3> x = {4.0f, 10.0f, 100.0f};
    std::cout << std::fixed << std::setprecision(1);
    for (float input : x) {
        std::cout << std::setw(5) << static_cast<int>(input * 100) << " visitors: "
                  << std::setw(5) << weight * input + bias << " minutes\n";
    }
    return 0;
}
