#include <iostream>
#include <sstream>
#include <string>
#include <thread>
#include <vector>

long sum_line(const std::string& line) {
    std::istringstream in(line);
    long sum = 0;
    long value = 0;
    while (in >> value) {
        sum += value;
    }
    return sum;
}

int main() {
    std::vector<std::string> lines(3);
    for (std::string& line : lines) {
        std::getline(std::cin, line);
    }
    std::vector<long> sums(3, 0);

    // Start one thread for each line here.

    long total = 0;
    for (int i = 0; i < 3; i++) {
        std::cout << "Sensor " << i + 1 << ": " << sums[i] << "\n";
        total += sums[i];
    }
    std::cout << "Total: " << total << "\n";
    return 0;
}
