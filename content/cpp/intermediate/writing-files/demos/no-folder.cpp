#include <fstream>
#include <iostream>

int main() {
    std::ofstream out("reports/morning.txt");
    if (!out) {
        std::cout << "Cannot write reports/morning.txt\n";
    } else {
        out << "Morning report\n";
        std::cout << "Written\n";
    }
    return 0;
}
