#include <fstream>
#include <iostream>
#include <string>

void write_night() {
    std::ofstream out("night.txt");
    out << "22:00 summit 35\n22:10 summit storm\n22:20 valley 12\n22:30 summit 41\n";
}

int main() {
    write_night();
    std::ifstream in("night.txt");
    std::string time;
    std::string station;
    int wind = 0;
    int count = 0;
    while (in >> time >> station >> wind) {
        count++;
    }
    std::cout << "Readings: " << count << "\n";
    return 0;
}
