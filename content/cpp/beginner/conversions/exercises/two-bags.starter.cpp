#include <iostream>
#include <string>

int main() {
    std::string first;
    std::string second;
    std::getline(std::cin, first);
    std::getline(std::cin, second);

    std::cout << "Together: " << first + second << "\n";
    return 0;
}
