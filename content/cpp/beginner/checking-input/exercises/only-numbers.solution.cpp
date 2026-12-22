#include <iostream>

int main() {
    int guests = 0;

    if (std::cin >> guests) {
        std::cout << "Guests: " << guests << "\n";
    } else {
        std::cout << "Not a number\n";
    }

    return 0;
}
