#include <iostream>
#include <sstream>
#include <string>

// A good request is one whole number from 0 to 2000, and nothing else.
bool good_request(const std::string& text) {
    std::istringstream in(text);
    int value = 0;
    std::string rest;
    if (!(in >> value) || (in >> rest)) {
        return false;
    }
    return value >= 0 && value <= 2000;
}

int main() {
    std::string line;
    while (std::getline(std::cin, line)) {
        std::cout << "\"" << line << "\": " << (good_request(line) ? "ok" : "refused") << "\n";
    }
    return 0;
}
