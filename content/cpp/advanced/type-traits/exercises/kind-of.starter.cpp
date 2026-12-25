#include <iostream>
#include <string>
#include <type_traits>

template <typename T>
std::string kind() {
    return "other";
}

int main() {
    std::string word;
    while (std::cin >> word) {
        if (word == "int") {
            std::cout << "int: " << kind<int>() << "\n";
        } else if (word == "long") {
            std::cout << "long: " << kind<long>() << "\n";
        } else if (word == "double") {
            std::cout << "double: " << kind<double>() << "\n";
        } else if (word == "bool") {
            std::cout << "bool: " << kind<bool>() << "\n";
        } else if (word == "string") {
            std::cout << "string: " << kind<std::string>() << "\n";
        }
    }
    return 0;
}
