#include <fstream>
#include <iostream>
#include <string>

int main() {
    {
        std::ofstream out("guests.txt");
        out << "cabin1 6\n";
        out << "cabin2 8\n";
    }
    {
        std::ofstream out("guests.txt", std::ios::app);
        out << "cabin3 4\n";
    }
    std::ifstream in("guests.txt");
    std::string line;
    while (std::getline(in, line)) {
        std::cout << line << "\n";
    }
    return 0;
}
