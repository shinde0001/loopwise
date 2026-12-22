#include <iostream>
#include <string>

int main() {
    std::string word;
    std::cin >> word;

    for (std::size_t i = 0; i < word.size(); i++) {
        if (i > 0) {
            std::cout << "-";
        }
        std::cout << word[i];
    }
    std::cout << "\n";
    return 0;
}
