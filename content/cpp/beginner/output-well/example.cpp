#include <iomanip>
#include <iostream>
#include <string>

int main() {
    const std::string title = "Weights this morning";
    const double car1 = 2350.46;
    const double car2 = 812.5;
    const double car3 = 96.0;

    std::cout << title << "\n\n";
    std::cout << std::fixed << std::setprecision(2);
    std::cout << "Car 1:" << std::setw(10) << car1 << " kg\n";
    std::cout << "Car 2:" << std::setw(10) << car2 << " kg\n";
    std::cout << "Car 3:" << std::setw(10) << car3 << " kg\n";
    return 0;
}
