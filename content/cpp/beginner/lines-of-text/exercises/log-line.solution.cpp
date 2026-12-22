#include <iostream>
#include <string>

int main() {
    std::string line = "";
    std::getline(std::cin, line);

    std::cout << "Log: \"" << line << "\"\n";
    std::cout << line.size() << " characters\n";
    return 0;
}
