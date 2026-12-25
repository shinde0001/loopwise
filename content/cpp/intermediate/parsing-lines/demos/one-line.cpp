#include <iostream>
#include <sstream>
#include <string>

int main() {
    std::string line = "22:00 summit 35";
    std::istringstream words(line);
    std::string time;
    std::string station;
    int wind = 0;
    words >> time >> station >> wind;
    std::cout << "time [" << time << "], station [" << station << "], wind " << wind << "\n";
    return 0;
}
