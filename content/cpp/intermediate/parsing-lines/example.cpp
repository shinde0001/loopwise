#include <fstream>
#include <iostream>
#include <optional>
#include <sstream>
#include <string>

struct Reading {
    std::string time;
    std::string station;
    int wind = 0;
};

std::optional<Reading> parse_line(const std::string& line) {
    std::istringstream words(line);
    Reading r;
    if (!(words >> r.time >> r.station >> r.wind)) {
        return std::nullopt;
    }
    std::string extra;
    if (words >> extra) {
        return std::nullopt;
    }
    return r;
}

void write_night() {
    std::ofstream out("night.txt");
    out << "22:00 summit 35\n22:10 summit storm\n22:20 valley 12 extra\n22:30 summit 41\n";
}

int main() {
    write_night();
    std::ifstream in("night.txt");
    std::string line;
    int number = 0;
    while (std::getline(in, line)) {
        number++;
        std::optional<Reading> r = parse_line(line);
        if (r) {
            std::cout << r->station << " at " << r->time << ": " << r->wind << " km/h\n";
        } else {
            std::cout << "Skipped line " << number << ": " << line << "\n";
        }
    }
    return 0;
}
