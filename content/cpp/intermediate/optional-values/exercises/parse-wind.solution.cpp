#include <iostream>
#include <optional>
#include <string>

std::optional<int> parse_wind(const std::string& text) {
    if (text.empty() || text.size() > 3) {
        return std::nullopt;
    }
    for (char c : text) {
        if (c < '0' || c > '9') {
            return std::nullopt;
        }
    }
    int wind = std::stoi(text);
    if (wind > 200) {
        return std::nullopt;
    }
    return wind;
}

int main() {
    std::optional<int> strongest;
    std::string text;
    while (std::cin >> text) {
        std::optional<int> wind = parse_wind(text);
        if (wind) {
            std::cout << *wind << " km/h\n";
            if (!strongest || *wind > *strongest) {
                strongest = wind;
            }
        } else {
            std::cout << text << ": not a wind\n";
        }
    }
    if (strongest) {
        std::cout << "Strongest: " << *strongest << "\n";
    } else {
        std::cout << "Strongest: none\n";
    }
    return 0;
}
