#include <fstream>
#include <iostream>
#include <map>
#include <optional>
#include <sstream>
#include <string>

// Saves what is typed into night.txt, as the sensor would.
void save_input() {
    std::ofstream out("night.txt");
    std::string line;
    while (std::getline(std::cin, line)) {
        out << line << "\n";
    }
}

struct Reading {
    std::string station;
    int wind = 0;
};

std::optional<Reading> parse_line(const std::string& line) {
    std::istringstream words(line);
    Reading r;
    std::string extra;
    if (!(words >> r.station >> r.wind) || words >> extra) {
        return std::nullopt;
    }
    if (r.wind < 0 || r.wind > 200) {
        return std::nullopt;
    }
    return r;
}

int main() {
    save_input();
    std::ifstream in("night.txt");
    std::map<std::string, int> strongest;
    std::map<std::string, int> count;
    int skipped = 0;
    std::string line;
    while (std::getline(in, line)) {
        std::optional<Reading> r = parse_line(line);
        if (!r) {
            skipped++;
            continue;
        }
        if (count[r->station] == 0 || r->wind > strongest[r->station]) {
            strongest[r->station] = r->wind;
        }
        count[r->station]++;
    }
    for (const auto& [station, wind] : strongest) {
        std::cout << station << ": " << wind << " km/h (readings: " << count[station] << ")\n";
    }
    std::cout << "Skipped: " << skipped << "\n";
    return 0;
}
