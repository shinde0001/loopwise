#include <iostream>
#include <optional>
#include <string>

std::optional<int> parse_wind(const std::string& text) {
    return std::stoi(text);
}

int main() {
    std::string text;
    while (std::cin >> text) {
        std::optional<int> wind = parse_wind(text);
        std::cout << *wind << " km/h\n";
    }
    return 0;
}
