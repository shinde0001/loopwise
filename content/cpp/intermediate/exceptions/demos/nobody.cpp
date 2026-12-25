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
    int wind = read_wind("-999");
    std::cout << "Wind " << wind << " km/h\n";
    return 0;
}
