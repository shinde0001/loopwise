#include <iostream>
#include <string>

int count_letter(const std::string& text, char letter) {
    int count = 0;
    for (std::size_t i = 0; i < text.size(); i++) {
        if (text[i] == letter) {
            count++;
        }
    }
    return count;
}

int main() {
    char letter = ' ';
    std::string text = "";
    std::cin >> letter;
    std::getline(std::cin >> std::ws, text);
    std::cout << "Found: " << count_letter(text, letter) << "\n";
    return 0;
}
