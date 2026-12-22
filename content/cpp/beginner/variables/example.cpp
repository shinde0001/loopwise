#include <iostream>

int main() {
    int guests = 12;
    int seats = 40;

    std::cout << "Guests: " << guests << "\n";
    guests = guests + 3;
    std::cout << "Guests: " << guests << "\n";
    std::cout << "Free: " << seats - guests << "\n";

    return 0;
}
