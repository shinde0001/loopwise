#include <iostream>
#include <random>

// The code under test: how many cabins does a group need? It has a hidden bug.
int cabins_needed(int guests, int seats) {
    return guests / seats + 1;
}

// The property: enough seats for everybody, and no cabin more than needed.
bool good(int guests, int seats, int cabins) {
    bool enough = cabins * seats >= guests;
    bool no_extra = cabins == 0 || (cabins - 1) * seats < guests;
    return enough && no_extra;
}

bool fails(int guests, int seats) {
    return !good(guests, seats, cabins_needed(guests, seats));
}

int main() {
    std::cout << "hand-written: " << (!fails(10, 8) && !fails(5, 4) && !fails(3, 8) ? "all pass" : "a failure") << "\n";

    std::mt19937 random(7);
    for (int i = 1; i <= 1000; i++) {
        int guests = static_cast<int>(random() % 100);
        int seats = static_cast<int>(random() % 10) + 1;
        if (fails(guests, seats)) {
            std::cout << "random case " << i << " fails: guests " << guests << ", seats " << seats << "\n";
            int g = 0;
            while (!fails(g, seats)) {
                g++;
            }
            int s = 1;
            while (!fails(g, s)) {
                s++;
            }
            std::cout << "smallest: guests " << g << ", seats " << s << ", cabins " << cabins_needed(g, s) << "\n";
            return 0;
        }
    }
    std::cout << "no failure in 1000 random cases\n";
    return 0;
}
