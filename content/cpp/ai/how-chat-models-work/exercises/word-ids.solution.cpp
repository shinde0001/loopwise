#include <iostream>
#include <string>
#include <vector>

const std::vector<std::string> words = {"unknown", "the", "card", "machine", "is"};

int id_of(const std::string& word) {
    for (std::size_t i = 1; i < words.size(); i++) {
        if (word == words[i]) {
            return static_cast<int>(i);
        }
    }
    return 0;
}

int main() {
    std::string word;
    while (std::cin >> word) {
        std::cout << id_of(word) << "\n";
    }
    return 0;
}
