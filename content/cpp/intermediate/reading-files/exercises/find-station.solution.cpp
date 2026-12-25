#include <fstream>
#include <iostream>
#include <string>

// Saves the rest of what is typed into night.txt, as the sensor would.
void save_input() {
    std::ofstream out("night.txt");
    std::string line;
    while (std::getline(std::cin, line)) {
        out << line << "\n";
    }
}

int main() {
    std::string station;
    std::getline(std::cin, station);
    save_input();
    std::ifstream in("night.txt");
    std::string line;
    int number = 0;
    int found = 0;
    while (std::getline(in, line)) {
        number++;
        if (line.rfind(station + " ", 0) == 0) {
            std::cout << "line " << number << ": " << line << "\n";
            found++;
        }
    }
    if (found == 0) {
        std::cout << station << ": not found\n";
    }
    return 0;
}
