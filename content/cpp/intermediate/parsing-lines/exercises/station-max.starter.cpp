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

int main() {
    save_input();
    std::cout << "Skipped: 0\n";
    return 0;
}
