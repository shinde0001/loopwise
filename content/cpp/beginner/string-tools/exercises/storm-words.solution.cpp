#include <cctype>
#include <iostream>
#include <string>

std::string lower(std::string text) {
    for (char& c : text) {
        c = std::tolower(static_cast<unsigned char>(c));
    }
    return text;
}

int main() {
    std::string line;
    std::getline(std::cin, line);
    if (lower(line).find("storm") != std::string::npos) {
        std::cout << "ALARM: " << line << "\n";
    } else {
        std::cout << "OK: " << line << "\n";
    }
    return 0;
}
