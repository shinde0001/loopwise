#include <concepts>
#include <iostream>
#include <sstream>
#include <string>
#include <vector>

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

    std::cout << "times in order: ?\n";
    std::cout << "wind in order: ?\n";
    return 0;
}
