#include <iomanip>
#include <iostream>
#include <string>
#include <vector>

constexpr double no_reading = -999.0;
constexpr double lowest = -40.0;
constexpr double highest = 125.0;

struct Reading {
    int minute;
    double degrees;
};

int main() {
    const std::vector<Reading> raw{
        {1, 30.1}, {2, 29.8}, {3, no_reading}, {4, 30.4},
        {4, 30.4}, {5, 304.0}, {6, 71.5}, {7, 30.2},
    };
    std::vector<Reading> clean;
    int missing = 0;
    int wrong = 0;
    int copies = 0;

    std::cout << std::fixed << std::setprecision(1);
    for (const Reading& r : raw) {
        std::string decision = "keep";
        if (r.degrees == no_reading) {
            decision = "leave out: no reading";
            ++missing;
        } else if (r.degrees < lowest || r.degrees > highest) {
            decision = "leave out: impossible value";
            ++wrong;
        } else if (!clean.empty() && clean.back().minute == r.minute && clean.back().degrees == r.degrees) {
            decision = "leave out: sent twice";
            ++copies;
        } else {
            clean.push_back(r);
        }
        std::cout << "minute " << r.minute << std::setw(8) << r.degrees << "  " << decision << "\n";
    }
    std::cout << raw.size() << " raw = " << clean.size() << " kept + " << missing << " missing + "
              << wrong << " wrong + " << copies << " copies\n";
    return 0;
}
