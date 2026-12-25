#include <cassert>
#include <iostream>

int free_seats(int seats, int guests) {
    assert(guests <= seats);
    return seats - guests;
}

int main() {
    std::cout << free_seats(8, 5) << "\n";
    std::cout << free_seats(8, 11) << "\n";
    return 0;
}
