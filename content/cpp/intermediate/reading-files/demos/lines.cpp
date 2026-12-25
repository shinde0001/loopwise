#include <fstream>
#include <iostream>
#include <string>

void write_night() {
    std::ofstream out("night.txt");
    out << "22:00 summit 35\n23:00 summit 52\n\n00:00 valley 12\n";
}

int main() {
    write_night();
    std::ifstream in("night.txt");
    std::string line;
    int number = 0;
    while (std::getline(in, line)) {
        number++;
        std::cout << number << ": [" << line << "]\n";
    }
    return 0;
}
