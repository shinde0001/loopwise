#include <cmath>
#include <iomanip>
#include <iostream>
#include <vector>

int main() {
    int n = 0;
    int parts = 0;
    std::cin >> n >> parts;
    std::vector<float> y(n, 0.0f);
    for (float& value : y) {
        std::cin >> value;
    }
    float mean = 0.0f;
    std::cout << std::fixed << std::setprecision(2);
    for (int part = 0; part < parts; ++part) {
        float loss = 0.0f;
        // 1. "Train": the mean of the days that are NOT in this part.
        // 2. Test: the mean of the misses, without sign, of the days in this part.
        std::cout << "Part " << part << ": " << loss << "\n";
        mean += loss / parts;
    }
    std::cout << "Mean: " << mean << "\n";
    return 0;
}
