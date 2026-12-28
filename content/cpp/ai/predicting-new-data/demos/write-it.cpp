#include <iostream>
#include <sstream>
#include <string>
#include <vector>

// Gives true when the text is one whole number and nothing else.
bool whole_number(const std::string& text, int& value) {
    std::istringstream in(text);
    std::string rest;
    return static_cast<bool>(in >> value) && !(in >> rest);
}

int main() {
    const std::vector<std::string> requests = {"310", "3 10", "abc", "12abc", "-5", ""};
    for (const std::string& request : requests) {
        int value = 0;
        if (whole_number(request, value)) {
            std::cout << "\"" << request << "\" -> " << value << "\n";
        } else {
            std::cout << "\"" << request << "\" -> refused\n";
        }
    }
    return 0;
}
