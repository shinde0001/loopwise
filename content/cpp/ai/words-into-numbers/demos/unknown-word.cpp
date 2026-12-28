#include <array>
#include <iostream>
#include <sstream>
#include <string>

int main() {
    const std::array<std::string, 4> vocabulary{"noisy", "rust", "crack", "smooth"};
    std::istringstream note("squeaky wheel");
    std::string word;
    int known = 0;
    while (note >> word) {
        for (const std::string& v : vocabulary) {
            if (word == v) {
                ++known;
            }
        }
    }
    std::cout << "known words in the note: " << known << "\n";
    return 0;
}
