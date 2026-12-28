#include <iostream>
#include <sstream>
#include <string>

int count_word(const std::string& text, const std::string& wanted) {
    std::istringstream in(text);
    std::string word;
    int count = 0;
    while (in >> word) {
        if (word == wanted) {
            ++count;
        }
    }
    return count;
}

int main() {
    std::cout << "rust in 'rust on the wheel': " << count_word("rust on the wheel", "rust") << "\n";
    std::cout << "rust in 'no rust on the wheel': " << count_word("no rust on the wheel", "rust") << "\n";
    return 0;
}
