#include <iostream>

int main() {
    int guests = 0;
    std::cin >> guests;

    if (guests == 0) {
        std::cout << "Nobody is waiting\n";
    }

    return 0;
}
