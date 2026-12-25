#include <iostream>
#include <string>
#include <string_view>

std::string_view field(std::string_view text, int number) {
    for (int i = 0; i < number; ++i) {
        std::size_t semicolon = text.find(';');
        if (semicolon == std::string_view::npos) {
            return {};
        }
        text.remove_prefix(semicolon + 1);
    }
    return text.substr(0, text.find(';'));
}

int main() {
    std::string line;
    while (std::cin >> line) {
        std::string_view kind = field(line, 1);
        if (kind.empty()) {
            std::cout << "broken: " << line << "\n";
            continue;
        }
        std::cout << field(line, 0) << " sends " << kind << " " << field(line, 2) << "\n";
    }
    return 0;
}
