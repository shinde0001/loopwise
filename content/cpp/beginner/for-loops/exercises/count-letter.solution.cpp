#include <iostream>
#include <string>

int main() {
    std::string word;
    char wanted = ' ';
    std::cin >> word >> wanted;

    int found = 0;
    for (std::size_t i = 0; i < word.size(); i++) {
        if (word[i] == wanted) {
            found++;
        }
    }

    std::cout << "Found: " << found << "\n";
    return 0;
}
