#include <iostream>
#include <optional>
#include <sstream>
#include <string>

std::optional<int> parse_wind_line(const std::string& line) {
    std::istringstream words(line);
    std::string station;
    int wind = 0;
    std::string extra;
    if (!(words >> station >> wind) || words >> extra) {
        return std::nullopt;
    }
    if (wind < 0 || wind > 200) {
        return std::nullopt;
    }
    return wind;
}

int main() {
    for (std::string line : {"summit 35", "summit -999", "summit 999", "summit 0"}) {
        std::optional<int> wind = parse_wind_line(line);
        std::cout << line << " -> " << (wind ? "kept" : "skipped") << "\n";
    }
    return 0;
}
