#include <iostream>

void announce() {
    std::cout << "Please board\n";
    std::cout << "Doors are closing\n";
}

int main() {
    int cars = 0;
    std::cin >> cars;
    for (int car = 1; car <= cars; car++) {
        std::cout << "Car " << car << "\n";
        announce();
    }
    std::cout << "End of day\n";
    return 0;
}
