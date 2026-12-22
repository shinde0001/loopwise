#include <iostream>

int main() {
    int guests = 0;
    bool good = false;

    while (std::cin >> guests) {
        if (guests >= 1 && guests <= 8) {
            good = true;
            break;
        }
        std::cout << "Please type a number from 1 to 8\n";
    }

    if (good) {
        std::cout << guests << " guests get in\n";
    } else {
        std::cout << "No usable number was typed\n";
    }
    return 0;
}
