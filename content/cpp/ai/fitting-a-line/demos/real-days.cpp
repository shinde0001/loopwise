#include <array>
#include <iomanip>
#include <iostream>
#include <string>

const std::array<float, 4> x = {1.0f, 2.0f, 3.0f, 4.0f};
const std::array<float, 4> y = {3.0f, 6.0f, 7.0f, 9.0f};

void show_misses(const std::string& name, float weight, float bias) {
    std::cout << name << ":";
    for (int i = 0; i < 4; i++) {
        std::cout << " " << weight * x[i] + bias - y[i];
    }
    std::cout << "\n";
}

int main() {
    std::cout << std::fixed << std::setprecision(1) << std::showpos;
    show_misses("weight 2.0, bias 1.0", 2.0f, 1.0f);
    show_misses("weight 1.9, bias 1.5", 1.9f, 1.5f);
    return 0;
}
