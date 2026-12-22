#include <iostream>
#include <string>

// Write the function count_letter here.

int main() {
    char letter = ' ';
    std::string text = "";
    std::cin >> letter;
    std::getline(std::cin >> std::ws, text);
    std::cout << "Found: " << text.size() << "\n";
    return 0;
}
