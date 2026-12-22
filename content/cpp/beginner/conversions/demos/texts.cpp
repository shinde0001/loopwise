#include <iostream>
#include <string>

int main() {
    int car = 7;
    std::string sign = "Car " + std::to_string(car);
    std::cout << sign << "\n";

    std::string typed = "12";
    std::cout << typed + "3" << "\n";
    std::cout << std::stoi(typed) + 3 << "\n";
    return 0;
}
