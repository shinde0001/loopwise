#include <iostream>

int main() {
    int station = 2;
    int minutes = 0;

    switch (station) {
        case 1:
            minutes = 4;
            break;
        case 2:
            minutes = 9;
            break;
        default:
            minutes = -1;
            break;
    }

    std::cout << minutes << "\n";

    return 0;
}
