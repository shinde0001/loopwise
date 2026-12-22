#include <iostream>

int main() {
    int guests = 45;
    int seats = 12;

    int full = guests / seats;
    int waiting = guests % seats;

    std::cout << "Full cabins: " << full << "\n";
    std::cout << "Still waiting: " << waiting << "\n";
    return 0;
}
