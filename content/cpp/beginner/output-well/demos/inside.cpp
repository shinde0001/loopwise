#include <iomanip>
#include <iostream>

int main() {
    const int car = 3;
    const double weight = 812.46;
    std::cout << "Car " << car << "\n";
    std::cout << weight << "\n";
    std::cout << std::fixed << std::setprecision(1);
    std::cout << weight << "\n";
    std::cout << std::setw(8) << weight << "\n";
    std::cout << weight << "\n";
    return 0;
}
