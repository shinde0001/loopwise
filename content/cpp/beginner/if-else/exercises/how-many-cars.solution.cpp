#include <iostream>

int main() {
    int guests = 0;
    std::cin >> guests;

    int cars = guests / 40;
    if (guests % 40 != 0) {
        ++cars;
    }

    if (cars == 0) {
        std::cout << "No car needed\n";
    } else {
        std::cout << "Cars: " << cars << "\n";
    }

    return 0;
}
