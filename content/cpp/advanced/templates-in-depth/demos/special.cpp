#include <iostream>
#include <string>

template <typename T>
std::string to_text(T value) {
    return std::to_string(value);
}

template <>
std::string to_text<bool>(bool value) {
    return value ? "open" : "closed";
}

int main() {
    std::cout << to_text(62) << "\n";
    std::cout << to_text(true) << "\n";
    std::cout << to_text(false) << "\n";
    return 0;
}
