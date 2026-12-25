#include <fstream>
#include <iostream>
#include <string>

void show(const std::string& name) {
    std::ifstream in(name);
    std::string line;
    while (std::getline(in, line)) {
        std::cout << "  " << line << "\n";
    }
}

int main() {
    {
        std::ofstream out("log.txt");
        out << "Monday: calm\n";
    }
    {
        std::ofstream out("log.txt", std::ios::app);
        out << "Tuesday: storm\n";
    }
    std::cout << "log.txt:\n";
    show("log.txt");
    return 0;
}
