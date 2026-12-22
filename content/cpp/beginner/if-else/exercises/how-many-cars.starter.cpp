#include <iostream>

int main() {
    int guests = 0;
    std::cin >> guests;

    int cars = guests / 40;

    std::cout << "Cars: " << cars << "\n";

    return 0;
}
