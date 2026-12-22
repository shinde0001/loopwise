#include <iostream>

int main() {
    int car = 0;

    if (!(std::cin >> car)) {
        std::cout << "Try again\n";
        std::cin >> car;
    }

    std::cout << "Car " << car << "\n";

    return 0;
}
