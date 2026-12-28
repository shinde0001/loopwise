#include <array>
#include <iostream>
#include <sstream>
#include <string>

// The user types one note on one line, for example "wheel noisy and rust on the wheel".
// The vocabulary is: noisy, rust, crack, smooth (in this order).
// Print the four counts with spaces between them, like "1 1 0 0",
// and on the next line "known words: 2" (how many words of the note are in the vocabulary).
// Words are compared exactly as typed, so "Noisy" is not "noisy".
int main() {
    const std::array<std::string, 4> vocabulary{"noisy", "rust", "crack", "smooth"};
    std::array<int, 4> counts{};
    std::string line;
    std::getline(std::cin, line);
    std::istringstream note(line);
    std::string word;
    int known = 0;
    while (note >> word) {
        for (std::size_t i = 0; i < vocabulary.size(); ++i) {
            if (word == vocabulary[i]) {
                ++counts[i];
                ++known;
            }
        }
    }
    std::cout << counts[0] << " " << counts[1] << " " << counts[2] << " " << counts[3] << "\n";
    std::cout << "known words: " << known << "\n";
    return 0;
}
