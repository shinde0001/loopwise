#include <iostream>
#include <string>

bool is_known(const std::string& station) {
    return station == "Valley" || station == "Summit" || station == "Lake";
}

int main() {
    std::string line;
    while (std::cin >> line) {
        std::size_t semicolon = line.find(';');
        std::string station = line.substr(0, semicolon);
        std::cout << station << ": " << (is_known(station) ? "known" : "unknown") << "\n";
    }
    return 0;
}
