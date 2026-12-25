#include <array>
#include <bit>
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

template <typename T>
std::array<unsigned char, sizeof(T)> to_bytes(const T& value) {
    static_assert(std::is_trivially_copyable_v<T>, "to_bytes needs a type that can be copied byte by byte");
    return std::bit_cast<std::array<unsigned char, sizeof(T)>>(value);
}

int main() {
    std::cout << to_bytes(Reading{3, 62.5}).size() << "\n";
    std::cout << to_bytes(Named{"lake", 4.0}).size() << "\n";
    return 0;
}
