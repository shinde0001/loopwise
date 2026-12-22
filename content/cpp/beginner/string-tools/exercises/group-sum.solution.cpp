#include <iostream>
#include <sstream>
#include <string>

int main() {
    std::string line;
    std::getline(std::cin, line);
    int groups = 0;
    int guests = 0;
    std::istringstream parts(line);
    std::string part;
    while (std::getline(parts, part, ';')) {
        groups++;
        guests += std::stoi(part);
    }
    std::cout << "Groups: " << groups << "\n";
    std::cout << "Guests: " << guests << "\n";
    return 0;
}
