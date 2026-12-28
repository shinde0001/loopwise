#include <iomanip>
#include <iostream>

int main() {
    int n = 0;
    std::cin >> n;
    int best_k = 0;
    float best = 0.0f;
    for (int i = 0; i < n; ++i) {
        int k = 0;
        float training = 0.0f;
        float validation = 0.0f;
        std::cin >> k >> training >> validation;
        if (i == 0 || validation < best) {
            best = validation;
            best_k = k;
        }
    }
    std::cout << std::fixed << std::setprecision(2);
    std::cout << "Best: k = " << best_k << ", validation " << best << "\n";
    return 0;
}
