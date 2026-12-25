#include <iostream>
#include <sstream>
#include <string>
#include <vector>

int smallest(const std::vector<int>& values) {
    int best = values.at(0);
    for (int v : values) {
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
    std::cout << "first name: ?\n";
    return 0;
}
