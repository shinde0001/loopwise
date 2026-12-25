#include <fstream>
#include <iostream>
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
    std::string time;
    std::string station;
    int wind = 0;
};

std::optional<Reading> parse_line(const std::string& line) {
    std::istringstream words(line);
    Reading r;
    std::string extra;
    if (!(words >> r.time >> r.station >> r.wind)) {
        return std::nullopt;
    }
    if (words >> extra) {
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
    std::string line;
    int number = 0;
    while (std::getline(in, line)) {
        number++;
        std::optional<Reading> r = parse_line(line);
        if (r) {
            std::cout << r->station << " at " << r->time << ": " << r->wind << " km/h\n";
        } else {
            std::cout << "Skipped line " << number << "\n";
        }
    }
    return 0;
}
