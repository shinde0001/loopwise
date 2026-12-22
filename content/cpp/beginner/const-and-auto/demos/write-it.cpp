#include <iostream>

int main() {
    // The big car.
    const int seats = 60;
    int guests = 41;
    std::cout << "Free seats: " << seats - guests << "\n";

    return 0;
}
