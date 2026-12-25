#include <cstddef>
#include <iostream>
#include <string>
#include <vector>

std::size_t first_letter(const std::string& name) {
    return name.empty() ? 0 : static_cast<unsigned char>(name[0]);
}

std::size_t all_letters(const std::string& name) {
    std::size_t h = 0;
    for (char c : name) {
        h = h * 31 + static_cast<unsigned char>(c);
    }
    return h;
}

int main() {
    std::vector<std::string> stations = {"Summit", "Spring", "Station", "Slope", "Sunny"};
    for (const std::string& s : stations) {
        std::cout << s << ": " << first_letter(s) % 10 << " / " << all_letters(s) % 10 << "\n";
    }
    return 0;
}
