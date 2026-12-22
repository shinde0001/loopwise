#include <iostream>
#include <string>

int main() {
    std::string car = "Snow Fox";
    char row = 'D';
    bool heated = false;

    std::cout << std::boolalpha;
    std::cout << car << ", row " << row << "\n";
    std::cout << "Heated: " << heated << "\n";

    return 0;
}
