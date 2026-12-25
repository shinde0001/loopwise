#include <fstream>
#include <iostream>
#include <string>
#include <vector>

void write_report(const std::vector<int>& winds) {
    std::ofstream out("report.txt");
    if (!out) {
        std::cout << "Cannot write report.txt\n";
        return;
    }
    out << "Morning report\n";
    for (int w : winds) {
        out << w << " km/h\n";
    }
}

int main() {
    write_report({35, 52, 40});
    std::ifstream in("report.txt");
    std::string line;
    while (std::getline(in, line)) {
        std::cout << line << "\n";
    }
    return 0;
}
