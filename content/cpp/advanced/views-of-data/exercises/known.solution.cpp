#include <iostream>
#include <string>
#include <string_view>

bool is_known(std::string_view station) {
    return station == "Valley" || station == "Summit" || station == "Lake";
}

int main() {
    std::string line;
    while (std::cin >> line) {
        std::string_view view = line;
        std::string_view station = view.substr(0, view.find(';'));
        std::cout << station << ": " << (is_known(station) ? "known" : "unknown") << "\n";
    }
    return 0;
}
