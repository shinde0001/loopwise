#include <cmath>
#include <iomanip>
#include <iostream>
#include <string>
#include <vector>

int main() {
    std::vector<std::string> words = {"the", "river", "bank"};
    float lists[3][2] = {{0, 0}, {2, 0}, {1, 1}};
    float share[3];
    float total = 0.0f;
    std::cout << std::fixed;

    for (int i = 0; i < 3; i++) {
        float score = lists[2][0] * lists[i][0] + lists[2][1] * lists[i][1];
        share[i] = std::exp(score);
        total += share[i];
        std::cout << std::left << std::setw(5) << words[i] << " score " << std::setprecision(1) << score
                  << ", e to the score " << std::setprecision(2) << share[i] << "\n";
    }

    float mix[2] = {0.0f, 0.0f};
    std::cout << std::setprecision(2);
    for (int i = 0; i < 3; i++) {
        share[i] = share[i] / total;
        mix[0] += share[i] * lists[i][0];
        mix[1] += share[i] * lists[i][1];
        std::cout << std::left << std::setw(5) << words[i] << " share " << share[i] << "\n";
    }
    std::cout << "bank was (1.00, 1.00) and is now (" << mix[0] << ", " << mix[1] << ")\n";
    return 0;
}
