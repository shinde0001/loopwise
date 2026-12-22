#include <iostream>

int main() {
    const int seats = 40;
    int guests = 12;
    const auto fare = 3.5;

    guests = guests + 6;
    std::cout << "Guests: " << guests << " of " << seats << "\n";
    std::cout << "Fare: " << fare << "\n";

    return 0;
}
