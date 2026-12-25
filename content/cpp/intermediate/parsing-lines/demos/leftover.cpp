#include <iostream>
#include <sstream>
#include <string>

void check(const std::string& line) {
    std::istringstream words(line);
    std::string time;
    std::string station;
    int wind = 0;
    std::string extra;
    if (!(words >> time >> station >> wind)) {
        std::cout << "broken:   " << line << "\n";
    } else if (words >> extra) {
        std::cout << "too much: " << line << " (left over: " << extra << ")\n";
    } else {
        std::cout << "ok:       " << line << "\n";
    }
}

int main() {
    check("22:00 summit 35");
    check("22:30 valley 12 extra");
    check("22:40 summit 41abc");
    check("22:50 summit 35.5");
    check("  23:00   summit   38  ");
    return 0;
}
