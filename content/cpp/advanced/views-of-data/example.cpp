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
    std::string message = "Valley;wind;45";
    std::string_view station = field(message, 0);
    std::string_view kind = field(message, 1);
    std::string_view value = field(message, 2);
    std::cout << "station " << station << ", " << kind << " = " << value << "\n";
    std::cout << "field 5 is empty: " << field(message, 5).empty() << "\n";
    return 0;
}
