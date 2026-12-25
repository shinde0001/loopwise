#include <iostream>
#include <stdexcept>
#include <string>

int main() {
    std::string word;
    int total = 0;
    while (std::cin >> word) {
        try {
            total += std::stoi(word);
        } catch (const std::exception& e) {
            std::cout << "Skipped: " << word << "\n";
        }
    }
    std::cout << "Total: " << total << "\n";
    return 0;
}
