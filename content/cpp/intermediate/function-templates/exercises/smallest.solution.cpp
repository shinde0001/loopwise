#include <iostream>
#include <sstream>
#include <string>
#include <vector>

template <typename T>
T smallest(const std::vector<T>& values) {
    T best = values.at(0);
    for (const T& v : values) {
        if (v < best) {
            best = v;
        }
    }
    return best;
}

int main() {
    std::string wind_line = "";
    std::string name_line = "";
    std::getline(std::cin, wind_line);
    std::getline(std::cin, name_line);

    std::vector<int> wind;
    std::istringstream numbers(wind_line);
    int n = 0;
    while (numbers >> n) {
        wind.push_back(n);
    }
    std::vector<std::string> names;
    std::istringstream words(name_line);
    std::string name = "";
    while (words >> name) {
        names.push_back(name);
    }

    if (wind.empty()) {
        std::cout << "smallest wind: none\n";
    } else {
        std::cout << "smallest wind: " << smallest(wind) << "\n";
    }
    if (names.empty()) {
        std::cout << "first name: none\n";
    } else {
        std::cout << "first name: " << smallest(names) << "\n";
    }
    return 0;
}
