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

template <>
std::string to_text<char>(char value) {
    return value == 'S' ? "snow" : value == 'R' ? "rain" : "dry";
}

int main() {
    std::string kind;
    while (std::cin >> kind) {
        if (kind == "wind") {
            int w = 0;
            std::cin >> w;
            std::cout << to_text(w) << "\n";
        } else if (kind == "door") {
            bool open = false;
            std::cin >> open;
            std::cout << to_text(open) << "\n";
        } else if (kind == "sky") {
            char sky = ' ';
            std::cin >> sky;
            std::cout << to_text(sky) << "\n";
        }
    }
    return 0;
}
