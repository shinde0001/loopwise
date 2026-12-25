#include <iostream>
#include <string>
#include <vector>

// The free seats of a cabin. Reviewed: const reference, no copies, the edges checked.
int free_seats(const std::vector<int>& bookings, int seats) {
    int taken = 0;
    for (int b : bookings) {
        taken += b;
    }
    return taken >= seats ? 0 : seats - taken;
}

int main() {
    std::cout << free_seats({}, 8) << " " << free_seats({3, 5}, 8) << " " << free_seats({6, 4}, 8) << "\n";
    return 0;
}
