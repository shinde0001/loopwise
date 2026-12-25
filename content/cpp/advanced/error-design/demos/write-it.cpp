#include <iostream>
#include <optional>
#include <string>

std::optional<int> read_number(const std::string& text) {
    if (text.empty() || text.size() > 4) {
        return std::nullopt;
    }
    int value = 0;
    for (char c : text) {
        if (c < '0' || c > '9') {
            return std::nullopt;
        }
        value = value * 10 + (c - '0');
    }
    return value;
}

int main() {
    for (std::string text : {"42", "4x", ""}) {
        std::optional<int> n = read_number(text);
        std::cout << "\"" << text << "\": " << (n ? std::to_string(*n) : "not a number") << "\n";
    }
    return 0;
}
