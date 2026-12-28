#include <array>
#include <iostream>
#include <sstream>
#include <string>

// The user types one note on one line. Count the words of the vocabulary: noisy, rust, crack, smooth.
// The weights are 2, 1, 5, -1 (in this order). The score is the sum of count times weight.
// Print "score: N". Then print "check the wheel" if the score is 4 or more, otherwise "fine".
int main() {
    const std::array<std::string, 4> vocabulary{"noisy", "rust", "crack", "smooth"};
    const std::array<int, 4> weights{2, 1, 5, -1};
    std::array<int, 4> counts{};
    std::string line;
    std::getline(std::cin, line);
    std::istringstream note(line);
    std::string word;
    while (note >> word) {
        for (std::size_t i = 0; i < vocabulary.size(); ++i) {
            if (word == vocabulary[i]) {
                ++counts[i];
            }
        }
    }
    int score = 0;
    for (std::size_t i = 0; i < counts.size(); ++i) {
        score += counts[i] * weights[i];
    }
    std::cout << "score: " << score << "\n";
    std::cout << (score >= 4 ? "check the wheel" : "fine") << "\n";
    return 0;
}
