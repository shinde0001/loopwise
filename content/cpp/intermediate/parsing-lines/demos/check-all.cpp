#include <iostream>
#include <sstream>
#include <string>

void check(const std::string& line) {
    std::istringstream words(line);
    std::string time;
    std::string station;
    int wind = 0;
    if (words >> time >> station >> wind) {
        std::cout << "ok:     " << line << "\n";
    } else {
        std::cout << "broken: " << line << "\n";
    }
}

int main() {
    check("22:00 summit 35");
    check("22:10 summit storm");
    check("22:20 summit");
    check("");
    check("22:30 valley 12 extra");
    return 0;
}
