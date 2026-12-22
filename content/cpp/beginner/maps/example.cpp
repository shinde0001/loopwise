#include <iostream>
#include <map>
#include <string>

int main() {
    std::map<std::string, int> guests;
    guests["valley"] = 12;
    guests["summit"] = 5;
    guests["valley"] += 3;

    if (!guests.contains("midway")) {
        std::cout << "No number for midway\n";
    }

    for (const auto& [station, count] : guests) {
        std::cout << station << ": " << count << "\n";
    }
    std::cout << guests.size() << " stations\n";
    return 0;
}
