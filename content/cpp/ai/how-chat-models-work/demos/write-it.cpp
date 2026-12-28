#include <cmath>
#include <iomanip>
#include <iostream>
#include <string>
#include <vector>

int main() {
    std::vector<std::string> words = {"flooded", "opened", "is"};
    std::vector<float> scores = {3.0f, 1.0f, 2.0f};
    float temperature = 1.0f;

    std::vector<float> chance;
    float total = 0.0f;
    for (float score : scores) {
        chance.push_back(std::exp(score / temperature));
        total += chance.back();
    }
    std::cout << std::fixed << std::setprecision(2);
    for (std::size_t i = 0; i < words.size(); i++) {
        std::cout << std::left << std::setw(8) << words[i] << " " << chance[i] / total << "\n";
    }
    return 0;
}
