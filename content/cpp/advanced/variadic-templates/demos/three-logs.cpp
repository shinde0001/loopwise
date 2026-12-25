#include <iostream>
#include <string>

void log_line(const std::string& time, const std::string& text) {
    std::cout << time << " " << text << "\n";
}

void log_line(const std::string& time, const std::string& sensor, int value) {
    std::cout << time << " " << sensor << " " << value << "\n";
}

void log_line(const std::string& time, const std::string& sensor, int value, const std::string& unit) {
    std::cout << time << " " << sensor << " " << value << " " << unit << "\n";
}

int main() {
    log_line("10:40", "door open");
    log_line("10:41", "wind", 62);
    log_line("10:42", "wind", 64, "km/h");
    return 0;
}
