#include <iostream>

int main() {
    const int seats = 40;
    const int guests = 12;
    const auto fare = 3;

    guests = guests + 6;
    fare = 3.5;
    std::cout << "Guests: " << guests << " of " << seats << "\n";
    std::cout << "Fare: " << fare << "\n";

    return 0;
}
