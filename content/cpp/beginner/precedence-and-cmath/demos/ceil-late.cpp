#include <cmath>
#include <iostream>

int main() {
    int guests = 45;
    int seats = 12;
    std::cout << std::ceil(guests / seats) << "\n";
    std::cout << std::ceil(static_cast<double>(guests) / seats) << "\n";
    return 0;
}
