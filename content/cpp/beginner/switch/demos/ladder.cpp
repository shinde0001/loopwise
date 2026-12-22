#include <iostream>

int main() {
    int station = 2;

    if (station == 1) {
        std::cout << "Valley\n";
    } else if (station == 2) {
        std::cout << "Middle station\n";
    } else if (station == 3) {
        std::cout << "Summit\n";
    } else {
        std::cout << "Unknown\n";
    }

    return 0;
}
