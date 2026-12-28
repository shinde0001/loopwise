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
        float sum = 0.0f;
        int trained = 0;
        for (int i = 0; i < n; ++i) {
            if (i % parts != part) {
                sum += y[i];
                ++trained;
            }
        }
        float p = sum / trained;
        float misses = 0.0f;
        int tested = 0;
        for (int i = 0; i < n; ++i) {
            if (i % parts == part) {
                misses += std::abs(p - y[i]);
                ++tested;
            }
        }
        float loss = misses / tested;
        std::cout << "Part " << part << ": " << loss << "\n";
        mean += loss / parts;
    }
    std::cout << "Mean: " << mean << "\n";
    return 0;
}
