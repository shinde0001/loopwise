#include <iostream>

int main() {
    int day = 0;
    std::cin >> day;

    switch (day) {
        case 1:
            std::cout << "Monday: the lift is checked\n";
            break;
        default:
            std::cout << "Open from 8 to 18\n";
            break;
    }

    return 0;
}
