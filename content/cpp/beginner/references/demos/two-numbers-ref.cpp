#include <iostream>

void board_one(int& waiting, int& free_seats) {
    waiting--;
    free_seats--;
}

int main() {
    int waiting = 30;
    int free_seats = 24;
    board_one(waiting, free_seats);
    std::cout << "Waiting: " << waiting << "\n";
    std::cout << "Free seats: " << free_seats << "\n";
    return 0;
}
