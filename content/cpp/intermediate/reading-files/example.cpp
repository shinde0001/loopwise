#include <fstream>
#include <iostream>

void write_night() {
    std::ofstream out("night.txt");
    out << "35\n52\n40\n";
}

int main() {
    write_night();
    std::ifstream in("night.txt");
    if (!in) {
        std::cout << "Cannot open night.txt\n";
        return 1;
    }
    int wind = 0;
    int count = 0;
    while (in >> wind) {
        count++;
        std::cout << "Reading " << count << ": " << wind << " km/h\n";
    }
    std::cout << count << " readings\n";
    return 0;
}
