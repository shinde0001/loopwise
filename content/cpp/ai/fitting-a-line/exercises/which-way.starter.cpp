#include <iostream>

int main() {
    float weight = 0.0f;
    float bias = 0.0f;
    std::cin >> weight >> bias;
    float quiet = weight * 1.0f + bias - 3.0f;
    float busy = weight * 4.0f + bias - 9.0f;
    float change = busy - quiet;
    // Use change and quiet to choose one of the five answers.
    if (change < -0.001f) {
        std::cout << "weight up\n";
    } else {
        std::cout << "done\n";
    }
    return 0;
}
