#include <fstream>
#include <iostream>

void write_night() {
    std::ofstream out("night.txt");
    out << "35\n52\nstorm\n40\n";
}

int main() {
    write_night();
    std::ifstream in("night.txt");
    int wind = 0;
    int count = 0;
    while (in >> wind) {
        count++;
    }
    std::cout << count << " readings\n";
    return 0;
}
