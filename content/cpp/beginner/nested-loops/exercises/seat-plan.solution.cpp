#include <iostream>

int main() {
    int rows = 0;
    int seats = 0;
    std::cin >> rows >> seats;

    for (int row = 1; row <= rows; row++) {
        for (int seat = 1; seat <= seats; seat++) {
            std::cout << "#";
        }
        std::cout << "\n";
    }
    return 0;
}
