#include <fstream>
#include <iostream>
#include <string>

// Prints a file, so that you can see what is in it.
void show_file(const std::string& name) {
    std::ifstream in(name);
    if (!in) {
        std::cout << "Cannot open " << name << "\n";
        return;
    }
    std::cout << "--- " << name << "\n";
    std::string line;
    while (std::getline(in, line)) {
        std::cout << line << "\n";
    }
}

void write_report(int count, int strongest) {
    std::ofstream out("report.txt");
    out << "Readings: " << count << "\n";
    if (count > 0) {
        out << "Strongest: " << strongest << "\n";
    }
}

int main() {
    int wind = 0;
    int count = 0;
    int strongest = 0;
    while (std::cin >> wind) {
        if (count == 0 || wind > strongest) {
            strongest = wind;
        }
        count++;
    }
    write_report(count, strongest);
    show_file("report.txt");
    return 0;
}
