#include <concepts>
#include <iostream>
#include <sstream>
#include <string>
#include <vector>

template <typename T>
concept Number = std::integral<T> || std::floating_point<T>;

template <Number T>
T total(const std::vector<T>& values) {
    T sum = 0;
    for (const T& v : values) {
        sum += v;
    }
    return sum;
}

int main() {
    std::string wind_line = "";
    std::string temp_line = "";
    std::getline(std::cin, wind_line);
    std::getline(std::cin, temp_line);

    std::vector<int> wind;
    std::istringstream w(wind_line);
    int n = 0;
    while (w >> n) {
        wind.push_back(n);
    }
    std::vector<double> temp;
    std::istringstream t(temp_line);
    double x = 0;
    while (t >> x) {
        temp.push_back(x);
    }

    std::cout << "wind total: " << total(wind) << "\n";
    std::cout << "temp total: " << total(temp) << "\n";
    return 0;
}
