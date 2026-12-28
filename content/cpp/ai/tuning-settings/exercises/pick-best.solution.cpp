#include <cmath>
#include <iomanip>
#include <iostream>
#include <string>
#include <vector>

// Gives the place of the smallest loss that is a real number, or -1 if there is none.
int pick_best(const std::vector<double>& losses) {
    int best = -1;
    for (std::size_t i = 0; i < losses.size(); ++i) {
        if (std::isfinite(losses[i]) && (best == -1 || losses[i] < losses[static_cast<std::size_t>(best)])) {
            best = static_cast<int>(i);
        }
    }
    return best;
}

int main() {
    // The words inf and nan are read as text, and std::stod turns them into numbers.
    std::vector<double> losses;
    std::string word;
    while (losses.size() < 20 && std::cin >> word) {
        losses.push_back(std::stod(word));
    }
    int best = pick_best(losses);
    if (best == -1) {
        std::cout << "no usable setting\n";
    } else {
        std::cout << "setting " << best + 1 << ", loss " << std::fixed << std::setprecision(2) << losses[static_cast<std::size_t>(best)] << "\n";
    }
    return 0;
}
