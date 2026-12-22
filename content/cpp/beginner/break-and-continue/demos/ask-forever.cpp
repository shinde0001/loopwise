#include <iostream>

int main() {
    int guests = 0;

    do {
        std::cin >> guests;
    } while (guests < 1 || guests > 8);

    std::cout << guests << " guests get in\n";
    return 0;
}
