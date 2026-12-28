#include <array>
#include <iomanip>
#include <iostream>
#include <string>
#include <vector>

using List = std::array<float, 2>;

int main() {
    std::vector<std::string> words = {"river", "lake", "savings", "bank"};
    std::vector<List> lists = {{2.0f, 0.0f}, {1.8f, 0.1f}, {0.0f, 2.0f}, {1.0f, 1.0f}};
    std::cout << std::fixed << std::setprecision(1);
    for (std::size_t i = 0; i < words.size(); i++) {
        float sum = 0.0f;
        for (std::size_t k = 0; k < 2; k++) {
            sum += lists[0][k] * lists[i][k];
        }
        std::cout << "river and " << std::left << std::setw(7) << words[i] << ": " << sum << "\n";
    }
    return 0;
}
