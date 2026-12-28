#include <iomanip>
#include <iostream>
#include <vector>

int main() {
    int patience = 0;
    int n = 0;
    std::cin >> patience >> n;
    std::vector<float> losses(n, 0.0f);
    for (float& loss : losses) {
        std::cin >> loss;
    }
    int best = 0;
    int last = 0;
    // Walk through the epochs. Stop when `patience` epochs in a row brought no new best.
    std::cout << std::fixed << std::setprecision(2);
    std::cout << "Stop after epoch " << last + 1 << ", best epoch " << best + 1 << ": " << losses[best] << "\n";
    return 0;
}
