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
    unsigned int seed = 0;
    int count = 0;
    std::cin >> seed >> count;
    std::mt19937 random(seed);
    // For each case: first guests = random() % 50, then seats = random() % 8 + 1.
    for (int i = 1; i <= count; i++) {
        int guests = static_cast<int>(random() % 50);
        int seats = static_cast<int>(random() % 8) + 1;
        if (fails(guests, seats)) {
            std::cout << "case " << i << ": guests " << guests << ", seats " << seats << "\n";
            return 0;
        }
    }
    std::cout << "no failure in " << count << " cases\n";
    return 0;
}
