#include <array>
#include <cmath>
#include <iomanip>
#include <iostream>

int main() {
    const std::array<float, 4> losses{1.0f, 2.0f, 4.0f, 5.0f};
    float mean = 0.0f;
    for (float loss : losses) {
        mean += loss / 4;
    }
    float squares = 0.0f;
    for (float loss : losses) {
        squares += (loss - mean) * (loss - mean) / 4;
    }
    std::cout << std::fixed << std::setprecision(2);
    std::cout << "mean " << mean << "\n";
    std::cout << "spread " << std::sqrt(squares) << "\n";
    return 0;
}
