#include <array>
#include <iostream>
#include <sstream>
#include <string>

int main() {
    const std::array<std::string, 4> vocabulary{"noisy", "rust", "crack", "smooth"};
    std::array<int, 4> counts{};
    std::istringstream note("wheel noisy and rust on the wheel");
    std::string word;
    while (note >> word) {
        for (std::size_t i = 0; i < vocabulary.size(); ++i) {
            if (word == vocabulary[i]) {
                ++counts[i];
            }
        }
    }
    for (std::size_t i = 0; i < vocabulary.size(); ++i) {
        std::cout << vocabulary[i] << " " << counts[i] << "\n";
    }
    return 0;
}
