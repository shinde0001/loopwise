#include <array>
#include <cmath>
#include <iomanip>
#include <iostream>
#include <string>
#include <vector>

using List = std::array<float, 2>;

void layer(std::vector<List>& now) {
    std::vector<List> after(now.size(), List{0, 0});
    for (std::size_t t = 0; t < now.size(); t++) {
        std::vector<float> share;
        float total = 0.0f;
        for (std::size_t i = 0; i <= t; i++) {
            share.push_back(std::exp(now[t][0] * now[i][0] + now[t][1] * now[i][1]));
            total += share[i];
        }
        for (std::size_t i = 0; i <= t; i++) {
            after[t][0] += share[i] / total * now[i][0];
            after[t][1] += share[i] / total * now[i][1];
        }
    }
    now = after;
}

int main() {
    std::vector<std::string> words = {"river", "bank", "there"};
    std::vector<List> now = {{2, 0}, {1, 1}, {0, 0.5f}};
    std::cout << std::fixed << std::setprecision(2);
    for (int l = 0; l <= 3; l++) {
        std::cout << "after layer " << l << ":";
        for (std::size_t t = 0; t < now.size(); t++) {
            std::cout << "  " << words[t] << " (" << now[t][0] << ", " << now[t][1] << ")";
        }
        std::cout << "\n";
        layer(now);
    }
    return 0;
}
