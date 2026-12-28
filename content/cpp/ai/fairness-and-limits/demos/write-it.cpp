#include <algorithm>
#include <array>
#include <iomanip>
#include <iostream>
#include <string>

struct Result {
    int cards;
    int right;
};

int main() {
    const std::array<std::string, 3> names = {"valley desk", "mid desk", "mail"};
    const std::array<Result, 3> groups = {{{400, 392}, {80, 76}, {20, 14}}};
    int cards = 0;
    int right = 0;
    float best = 0;
    float worst = 100;
    std::cout << std::fixed << std::setprecision(1);
    for (std::size_t g = 0; g < groups.size(); ++g) {
        float percent = 100.0f * static_cast<float>(groups[g].right) / static_cast<float>(groups[g].cards);
        std::cout << std::left << std::setw(12) << names[g] << std::right << std::setw(6) << percent
                  << " percent of " << groups[g].cards << "\n";
        cards += groups[g].cards;
        right += groups[g].right;
        best = std::max(best, percent);
        worst = std::min(worst, percent);
    }
    std::cout << std::left << std::setw(12) << "together" << std::right << std::setw(6)
              << 100.0f * static_cast<float>(right) / static_cast<float>(cards) << " percent of " << cards << "\n";
    std::cout << "gap between the groups: " << best - worst << " points\n";
    return 0;
}
