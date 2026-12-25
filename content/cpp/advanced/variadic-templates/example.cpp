#include <iostream>

template <typename... Parts>
void log_line(const Parts&... parts) {
    std::cout << "[" << sizeof...(parts) << "]";
    ((std::cout << " " << parts), ...);
    std::cout << "\n";
}

template <typename... Values>
auto total(Values... values) {
    return (values + ...);
}

int main() {
    log_line("10:40", "wind", 62, "km/h");
    log_line("10:41", "door open");
    std::cout << "Guests: " << total(12, 8, 30) << "\n";
    return 0;
}
