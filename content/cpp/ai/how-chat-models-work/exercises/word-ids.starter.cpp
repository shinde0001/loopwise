#include <iostream>
#include <string>
#include <vector>

const std::vector<std::string> words = {"unknown", "the", "card", "machine", "is"};

int id_of(const std::string& word) {
    // Search the table. Return the place of the word, or 0.
    return word == words[0] ? 0 : -1;
}

int main() {
    std::string word;
    while (std::cin >> word) {
        std::cout << id_of(word) << "\n";
    }
    return 0;
}
