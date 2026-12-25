#include <iostream>
#include <string>
#include <type_traits>

template <typename T>
std::string show(const T& value) {
    if constexpr (std::is_same_v<T, bool>) {
        return value ? "on" : "off";
    } else if constexpr (std::is_integral_v<T>) {
        return std::to_string(value);
    } else {
        return "\"" + value + "\"";
    }
}

int main() {
    std::cout << show(62) << "\n";
    std::cout << show(true) << "\n";
    std::cout << show(std::string("Lake")) << "\n";
    std::cout << std::is_integral_v<int> << std::is_integral_v<bool> << std::is_integral_v<double> << "\n";
    return 0;
}
