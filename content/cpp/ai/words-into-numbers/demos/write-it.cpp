#include <array>
#include <iostream>
#include <string>

int main() {
    const std::array<std::string, 7> days{"monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"};
    const std::string today = "wednesday";
    for (std::size_t i = 0; i < days.size(); ++i) {
        std::cout << (i == 0 ? "" : " ") << (days[i] == today ? 1 : 0);
    }
    std::cout << "\n";
    return 0;
}
