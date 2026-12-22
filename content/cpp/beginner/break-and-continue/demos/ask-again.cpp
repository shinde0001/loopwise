#include <iostream>

int main() {
    int guests = 0;

    do {
        std::cout << "How many guests (1 to 8)?\n";
        std::cin >> guests;
    } while (guests < 1 || guests > 8);

    std::cout << guests << " guests get in\n";
    return 0;
}
