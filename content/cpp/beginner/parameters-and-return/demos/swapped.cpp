#include <iostream>

int free_seats(int seats, int guests) {
    return seats - guests;
}

int main() {
    std::cout << free_seats(24, 9) << "\n";
    std::cout << free_seats(9, 24) << "\n";
    return 0;
}
