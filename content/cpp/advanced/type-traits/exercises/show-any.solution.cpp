#include <iostream>
#include <string>
#include <type_traits>

template <typename T>
std::string show(const T& value) {
    if constexpr (std::is_same_v<T, bool>) {
        return value ? "open" : "closed";
    } else if constexpr (std::is_integral_v<T>) {
        return std::to_string(value);
    } else if constexpr (std::is_floating_point_v<T>) {
        return std::to_string(static_cast<long long>(value * 10)) + " tenths";
    } else {
        return "\"" + value + "\"";
    }
}

int main() {
    std::string kind;
    while (std::cin >> kind) {
        if (kind == "wind") {
            int w = 0;
            std::cin >> w;
            std::cout << show(w) << "\n";
        } else if (kind == "door") {
            bool open = false;
            std::cin >> open;
            std::cout << show(open) << "\n";
        } else if (kind == "rain") {
            double r = 0;
            std::cin >> r;
            std::cout << show(r) << "\n";
        } else if (kind == "name") {
            std::string n;
            std::cin >> n;
            std::cout << show(n) << "\n";
        }
    }
    return 0;
}
