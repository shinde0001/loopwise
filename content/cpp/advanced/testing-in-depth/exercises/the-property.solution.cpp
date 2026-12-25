#include <iostream>

// True if `cabins` cabins with `seats` seats each are right for the group:
// enough seats for every guest, and not one cabin more than needed.
bool good(int guests, int seats, int cabins) {
    bool enough = cabins * seats >= guests;
    bool no_extra = cabins == 0 || (cabins - 1) * seats < guests;
    return enough && no_extra;
}

int main() {
    int guests = 0;
    int seats = 0;
    int cabins = 0;
    // Each line: guests, seats per cabin, and the cabins that a program answered.
    while (std::cin >> guests >> seats >> cabins) {
        std::cout << (good(guests, seats, cabins) ? "ok" : "wrong") << "\n";
    }
    return 0;
}
