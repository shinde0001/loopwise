#include <cmath>
#include <iomanip>
#include <iostream>
#include <vector>

int main() {
    int settings = 0;
    int parts = 0;
    std::cin >> settings >> parts;
    int best_k = 0;
    float best_mean = 0.0f;
    std::cout << std::fixed << std::setprecision(2);
    for (int s = 0; s < settings; ++s) {
        int k = 0;
        std::vector<float> losses(parts, 0.0f);
        float mean = 0.0f;
        float squares = 0.0f;
        std::cin >> k;
        for (float& loss : losses) {
            std::cin >> loss;
        }
        for (float loss : losses) {
            mean += loss / parts;
        }
        for (float loss : losses) {
            squares += (loss - mean) * (loss - mean) / parts;
        }
        std::cout << "k = " << k << ": mean " << mean << ", spread " << std::sqrt(squares) << "\n";
        if (s == 0 || mean < best_mean) {
            best_mean = mean;
            best_k = k;
        }
    }
    std::cout << "Choose k = " << best_k << "\n";
    return 0;
}
