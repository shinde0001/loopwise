#include <iostream>
#include <stdexcept>
#include <string>

int read_value(const std::string& sensor, int value) {
    return value;
}

int main() {
    std::string sensor;
    int value = 0;
    while (std::cin >> sensor >> value) {
        std::cout << sensor << ": " << read_value(sensor, value) << "\n";
    }
    return 0;
}
