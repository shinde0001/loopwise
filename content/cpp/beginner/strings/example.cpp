#include <iostream>
#include <string>

int main() {
    std::string car = "Edelweiss";
    std::string guide = "Rafael";
    std::string line = car + " with " + guide;

    std::cout << line << "\n";
    std::cout << "Characters: " << line.size() << "\n";
    car = "Gentian";
    std::cout << car << "\n";
    std::cout << line << "\n";

    return 0;
}
