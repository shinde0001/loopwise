#include <iostream>
#include <string>
#include <type_traits>

template <typename T>
std::string kind() {
    if constexpr (std::is_same_v<T, bool>) {
        return "switch";
    } else if constexpr (std::is_integral_v<T>) {
        return "whole number";
    } else if constexpr (std::is_floating_point_v<T>) {
        return "decimal";
    } else {
        return "other";
    }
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
