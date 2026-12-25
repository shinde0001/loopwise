#include <iostream>
#include <string>

template <typename First, typename... Rest>
void log_line(const First& first, const Rest&... rest) {
    std::cout << first;
    ((std::cout << ", " << rest), ...);
    std::cout << "\n";
}

int main() {
    std::string time;
    std::string sensor;
    int value = 0;
    std::string unit;
    std::cin >> time >> sensor >> value >> unit;
    log_line(time);
    log_line(time, sensor);
    log_line(time, sensor, value, unit);
    return 0;
}
