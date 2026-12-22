#include <iostream>
#include <string>

void board(int& waiting, int& free_seats) {
    while (waiting > 0 && free_seats > 0) {
        waiting--;
        free_seats--;
    }
}

void show(const std::string& what, int count) {
    std::cout << what << ": " << count << "\n";
}

int main() {
    int guests = 30;
    int seats = 24;
    board(guests, seats);
    show("Still waiting", guests);
    show("Free seats", seats);
    return 0;
}
