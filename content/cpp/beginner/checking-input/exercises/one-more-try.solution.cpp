#include <iostream>

int main() {
    int car = 0;

    if (!(std::cin >> car)) {
        std::cout << "Try again\n";
        std::cin.clear();
        std::cin.ignore(1000, '\n');
        std::cin >> car;
    }

    if (std::cin) {
        std::cout << "Car " << car << "\n";
    } else {
        std::cout << "Ask Edda\n";
    }

    return 0;
}
