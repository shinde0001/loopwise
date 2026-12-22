#include <iomanip>
#include <iostream>

int main() {
    int total = 0;
    int guests = 0;
    std::cin >> total >> guests;

    double average = static_cast<double>(total) / guests;
    std::cout << std::fixed << std::setprecision(1);
    std::cout << "Average: " << average << "\n";
    return 0;
}
