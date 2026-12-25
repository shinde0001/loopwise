#include <fstream>
#include <iostream>
#include <string>

void write_stations() {
    std::ofstream out("stations.txt");
    out << "Valley\nMiddle\nSummit\n";
}

int main() {
    write_stations();
    std::ifstream in("stations.txt");
    if (!in) {
        std::cout << "Cannot open stations.txt\n";
        return 1;
    }
    std::string name;
    while (std::getline(in, name)) {
        std::cout << "Station: " << name << "\n";
    }
    return 0;
}
