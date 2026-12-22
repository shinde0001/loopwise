#include <iostream>
#include <sstream>
#include <string>

int main() {
    std::string line = "Mia Berg;4;valley";

    std::size_t end = line.find(';');
    std::string name = line.substr(0, end);
    std::cout << "Name: " << name << "\n";

    std::istringstream parts(line);
    std::string part;
    while (std::getline(parts, part, ';')) {
        std::cout << "[" << part << "]\n";
    }
    return 0;
}
