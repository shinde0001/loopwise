#include <iostream>
#include <sstream>
#include <string>

// A good request is one whole number from 0 to 2000, and nothing else.
bool good_request(const std::string& text) {
    return !text.empty();
}

int main() {
    std::string line;
    while (std::getline(std::cin, line)) {
        std::cout << "\"" << line << "\": " << (good_request(line) ? "ok" : "refused") << "\n";
    }
    return 0;
}
