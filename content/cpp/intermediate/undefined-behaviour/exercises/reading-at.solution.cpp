#include <iostream>
#include <sstream>
#include <string>
#include <vector>

int main() {
    std::string line = "";
    std::getline(std::cin, line);
    std::istringstream numbers(line);
    std::vector<int> readings;
    int n = 0;
    while (numbers >> n) {
        readings.push_back(n);
    }
    int pos = 0;
    std::cin >> pos;
    if (pos < 0 || pos >= static_cast<int>(readings.size())) {
        std::cout << "no reading " << pos << "\n";
    } else {
        std::cout << "reading " << pos << ": " << readings[pos] << "\n";
    }
    return 0;
}
