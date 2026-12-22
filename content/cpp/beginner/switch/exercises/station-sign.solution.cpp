#include <iostream>

int main() {
    int station = 0;
    std::cin >> station;

    switch (station) {
        case 1:
            std::cout << "Valley\n";
            break;
        case 2:
            std::cout << "Middle station\n";
            break;
        case 3:
            std::cout << "Summit\n";
            break;
        default:
            std::cout << "Unknown\n";
            break;
    }

    return 0;
}
