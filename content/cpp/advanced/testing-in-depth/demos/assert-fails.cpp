#include <cassert>
#include <iostream>

int cabins_needed(int guests, int seats) {
    return guests / seats + 1;
}

int main() {
    for (int guests = 0; guests <= 20; guests++) {
        int cabins = cabins_needed(guests, 4);
        // The property, checked for every group from 0 to 20 guests.
        assert(cabins == 0 || (cabins - 1) * 4 < guests);
    }
    std::cout << "all groups are fine\n";
    return 0;
}
