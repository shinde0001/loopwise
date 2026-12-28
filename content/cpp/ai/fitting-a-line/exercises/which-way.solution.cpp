#include <iostream>

int main() {
    float weight = 0.0f;
    float bias = 0.0f;
    std::cin >> weight >> bias;
    float quiet = weight * 1.0f + bias - 3.0f;
    float busy = weight * 4.0f + bias - 9.0f;
    float change = busy - quiet;
    if (change < -0.001f) {
        std::cout << "weight up\n";
    } else if (change > 0.001f) {
        std::cout << "weight down\n";
    } else if (quiet < -0.001f) {
        std::cout << "bias up\n";
    } else if (quiet > 0.001f) {
        std::cout << "bias down\n";
    } else {
        std::cout << "done\n";
    }
    return 0;
}
