#include <algorithm>
#include <cmath>
#include <iomanip>
#include <iostream>
#include <vector>

// Turns scores into chances that add up to 1.
std::vector<double> softmax(std::vector<double> scores) {
    double biggest = *std::max_element(scores.begin(), scores.end());
    double total = 0;
    for (double& s : scores) {
        s = std::exp(s - biggest);
        total += s;
    }
    for (double& s : scores) {
        s /= total;
    }
    return scores;
}

int main() {
    std::size_t count = 0;
    std::cin >> count;
    std::vector<double> scores(count);
    for (double& s : scores) {
        std::cin >> s;
    }
    std::vector<double> chances = softmax(scores);
    std::cout << std::fixed << std::setprecision(3);
    for (std::size_t k = 0; k < chances.size(); ++k) {
        std::cout << "class " << k << ": " << chances[k] << "\n";
    }
    return 0;
}
