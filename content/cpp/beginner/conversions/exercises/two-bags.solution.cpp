#include <iostream>
#include <string>

int main() {
    std::string first;
    std::string second;
    std::getline(std::cin, first);
    std::getline(std::cin, second);

    int sum = std::stoi(first) + std::stoi(second);
    std::cout << "Together: " << sum << " kg\n";
    return 0;
}
