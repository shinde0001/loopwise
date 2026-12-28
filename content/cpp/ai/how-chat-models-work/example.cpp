#include <array>
#include <cmath>
#include <iomanip>
#include <iostream>
#include <string>
#include <vector>

using List = std::array<float, 2>;

enum Token { THE, RIVER, SAVINGS, BANK };

const std::vector<std::string> words = {"the", "river", "savings", "bank"};
const std::vector<List> lists = {{0, 0}, {2, 0}, {0, 2}, {1, 1}};
const std::vector<std::string> next_words = {"flooded", "opened", "is"};
const std::vector<List> out = {{2, 0}, {0, 2}, {0.8f, 0.8f}};

float match(const List& a, const List& b) {
    float sum = 0.0f;
    for (std::size_t k = 0; k < a.size(); k++) {
        sum += a[k] * b[k];
    }
    return sum;
}

std::vector<float> to_shares(std::vector<float> v) {
    float total = 0.0f;
    for (float& x : v) {
        x = std::exp(x);
        total += x;
    }
    for (float& x : v) {
        x = x / total;
    }
    return v;
}

int main() {
    std::vector<std::vector<int>> texts = {{THE, RIVER, BANK}, {THE, SAVINGS, BANK}};
    std::cout << std::fixed << std::setprecision(2);
    for (const std::vector<int>& text : texts) {
        std::vector<float> score;
        for (int token : text) {
            score.push_back(match(lists[text.back()], lists[token]));
        }
        std::vector<float> share = to_shares(score);

        List mix = {0.0f, 0.0f};
        for (std::size_t i = 0; i < text.size(); i++) {
            for (std::size_t k = 0; k < mix.size(); k++) {
                mix[k] += share[i] * lists[text[i]][k];
            }
        }
        std::cout << words[text[0]] << " " << words[text[1]] << " " << words[text[2]]
                  << ": water " << mix[0] << ", money " << mix[1] << "\n";

        std::vector<float> chance;
        for (const List& row : out) {
            chance.push_back(match(mix, row));
        }
        chance = to_shares(chance);
        for (std::size_t j = 0; j < chance.size(); j++) {
            std::cout << "   " << std::left << std::setw(8) << next_words[j] << chance[j] << "\n";
        }
    }
    return 0;
}
