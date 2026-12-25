#include <concepts>
#include <iostream>
#include <sstream>
#include <string>
#include <vector>

template <std::totally_ordered T>
bool in_order(const std::vector<T>& values) {
    for (std::size_t i = 1; i < values.size(); i++) {
        if (values[i] < values[i - 1]) {
            return false;
        }
    }
    return true;
}

std::string yes_no(bool b) {
    return b ? "yes" : "no";
}

int main() {
    std::string time_line = "";
    std::string wind_line = "";
    std::getline(std::cin, time_line);
    std::getline(std::cin, wind_line);

    std::vector<std::string> times;
    std::istringstream t(time_line);
    std::string time = "";
    while (t >> time) {
        times.push_back(time);
    }
    std::vector<int> wind;
    std::istringstream w(wind_line);
    int n = 0;
    while (w >> n) {
        wind.push_back(n);
    }

    std::cout << "times in order: " << yes_no(in_order(times)) << "\n";
    std::cout << "wind in order: " << yes_no(in_order(wind)) << "\n";
    return 0;
}
