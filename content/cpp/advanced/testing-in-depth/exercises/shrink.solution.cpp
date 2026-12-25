#include <iostream>
#include <random>

// The code under test. Somewhere it is wrong.
int cabins_needed(int guests, int seats) {
    if (guests > 40) {
        return guests / seats;
    }
    return (guests + seats - 1) / seats;
}

bool fails(int guests, int seats) {
    int cabins = cabins_needed(guests, seats);
    bool enough = cabins * seats >= guests;
    bool no_extra = cabins == 0 || (cabins - 1) * seats < guests;
    return !(enough && no_extra);
}

int main() {
    int guests = 0;
    int seats = 0;
    std::cin >> guests >> seats;
    if (!fails(guests, seats)) {
        std::cout << "this case does not fail\n";
        return 0;
    }
    // Find the smallest guests that still fail with these seats, then the smallest seats.
    int g = 0;
    while (!fails(g, seats)) {
        g++;
    }
    int s = 1;
    while (!fails(g, s)) {
        s++;
    }
    guests = g;
    seats = s;
    std::cout << "smallest: guests " << guests << ", seats " << seats << "\n";
    return 0;
}
