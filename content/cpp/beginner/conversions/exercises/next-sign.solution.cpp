#include <iostream>
#include <string>

int main() {
    int number = 0;
    std::cin >> number;

    std::string sign = "CAR-" + std::to_string(number + 1);
    std::cout << sign << "\n";
    std::cout << "Characters: " << sign.size() << "\n";
    return 0;
}
