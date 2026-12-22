#include <algorithm>
#include <cmath>
#include <iomanip>
#include <iostream>

int main() {
    double across = 1200;
    double up = 500;
    double cable = std::sqrt(across * across + up * up);
    std::cout << "Cable: " << cable << " m\n";

    int seats = 12;
    int waiting = 45;
    int boarding = std::min(seats, waiting);
    std::cout << "Get in: " << boarding << "\n";
    std::cout << "Wait: " << waiting - boarding << "\n";
    return 0;
}
