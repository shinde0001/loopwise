#include <fstream>
#include <iostream>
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

bool is_good(const std::string& line) {
    return true;
}

int main() {
    save_input();
    std::ifstream in("night.txt");
    std::string line;
    int good = 0;
    int broken = 0;
    while (std::getline(in, line)) {
        if (is_good(line)) {
            good++;
        } else {
            broken++;
        }
    }
    std::cout << "Good: " << good << ", broken: " << broken << "\n";
    return 0;
}
