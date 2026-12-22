#include <iostream>
#include <string>

int main() {
    int guests = 0;
    for (int car = 1; car <= 4; car++) {
        guests += 8;
        std::cout << "Car " << car << " leaves. Guests on the line: " << guests << "\n";
    }

    std::string station = "SUMMIT";
    for (std::size_t i = 0; i < station.size(); i++) {
        std::cout << station[i] << " ";
    }
    std::cout << "\n";
    return 0;
}
