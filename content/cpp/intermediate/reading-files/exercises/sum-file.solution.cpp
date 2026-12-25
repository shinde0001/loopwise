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
    std::ifstream in("night.txt");
    if (!in) {
        std::cout << "Cannot open night.txt\n";
        return 0;
    }
    int wind = 0;
    int count = 0;
    int sum = 0;
    int strongest = 0;
    while (in >> wind) {
        if (count == 0 || wind > strongest) {
            strongest = wind;
        }
        count++;
        sum += wind;
    }
    std::cout << "Readings: " << count << "\n";
    std::cout << "Sum: " << sum << "\n";
    if (count > 0) {
        std::cout << "Strongest: " << strongest << "\n";
    }
    return 0;
}
