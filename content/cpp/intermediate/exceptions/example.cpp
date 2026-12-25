#include <iostream>
#include <stdexcept>
#include <string>

int read_wind(const std::string& text) {
    int wind = std::stoi(text);
    if (wind < 0) {
        throw std::runtime_error("no wind is below zero: " + text);
    }
    return wind;
}

int main() {
    for (std::string text : {"35", "-999", "40"}) {
        try {
            int wind = read_wind(text);
            std::cout << "Wind " << wind << " km/h\n";
        } catch (const std::runtime_error& e) {
            std::cout << "Skipped: " << e.what() << "\n";
        }
    }
    return 0;
}
