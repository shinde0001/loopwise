#include <fstream>
#include <iostream>
#include <string>

int main() {
    {
        std::ofstream out("night.txt");
        out << "35\n52\n40\n";
    }
    std::ifstream in("night.txt");
    std::string line;
    int count = 0;
    while (std::getline(in, line)) {
        count++;
    }
    std::cout << count << " lines\n";
    return 0;
}
