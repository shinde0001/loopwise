#include <iostream>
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

int main() {
    std::cout << "Reading: " << std::is_trivially_copyable_v<Reading> << "\n";
    std::cout << "Named: " << std::is_trivially_copyable_v<Named> << "\n";
    return 0;
}
