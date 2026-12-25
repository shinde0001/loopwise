#include <fstream>
#include <iostream>
#include <string>

// Saves what is typed into night.txt, as the sensor would.
void save_input() {
    std::ofstream out("night.txt");
    std::string line;
    while (std::getline(std::cin, line)) {
        out << line << "\n";
    }
}

int main() {
    save_input();
    int lines = 0;
    int empty = 0;
    std::cout << lines << " lines, " << empty << " empty\n";
    return 0;
}
