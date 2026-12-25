#include <iostream>
#include <stdexcept>
#include <string>

int read_wind(const std::string& text) {
    try {
        return std::stoi(text);
    } catch (const std::exception& e) {
        return 0;
    }
}

int main() {
    std::cout << "Wind: " << read_wind("storm") << " km/h\n";
    return 0;
}
