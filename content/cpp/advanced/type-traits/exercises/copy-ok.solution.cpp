#include <iostream>
#include <memory>
#include <string>
#include <type_traits>

struct Reading {
    int sensor = 0;
    double value = 0;
};

struct Named {
    std::string name;
    double value = 0;
};

struct Owned {
    std::unique_ptr<int> data;
};

template <typename T>
std::string bytes_ok() {
    if constexpr (std::is_pointer_v<T>) {
        return "only the address";
    } else if constexpr (std::is_trivially_copyable_v<T>) {
        return "yes";
    } else {
        return "no";
    }
}

int main() {
    std::string word;
    while (std::cin >> word) {
        if (word == "Reading") {
            std::cout << "Reading: " << bytes_ok<Reading>() << "\n";
        } else if (word == "Named") {
            std::cout << "Named: " << bytes_ok<Named>() << "\n";
        } else if (word == "Owned") {
            std::cout << "Owned: " << bytes_ok<Owned>() << "\n";
        } else if (word == "int") {
            std::cout << "int: " << bytes_ok<int>() << "\n";
        } else if (word == "pointer") {
            std::cout << "pointer: " << bytes_ok<int*>() << "\n";
        }
    }
    return 0;
}
