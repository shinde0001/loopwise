#include <iostream>
#include <string>

bool is_known(const std::string& station) {
    return station == "Valley" || station == "Summit";
}

int main() {
    std::string message = "Valley;wind;45";
    std::string station = message.substr(0, 6);
    std::cout << station << " known: " << is_known(station) << "\n";
    std::cout << "Summit known: " << is_known("Summit") << "\n";
    return 0;
}
