#include <iomanip>
#include <iostream>

int main() {
    const double valley = 3.5;
    const double middle = 12.25;
    const double summit = 104.0;

    std::cout << std::fixed << std::setprecision(2);
    std::cout << "Valley:" << std::setw(8) << valley << "\n";
    std::cout << "Middle:" << std::setw(8) << middle << "\n";
    std::cout << "Summit:" << std::setw(8) << summit << "\n";
    return 0;
}
