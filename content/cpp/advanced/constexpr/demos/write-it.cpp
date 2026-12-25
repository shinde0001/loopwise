#include <iostream>

constexpr int seats_per_cabin = 8;

constexpr int cabins_for(int people) {
    return (people + seats_per_cabin - 1) / seats_per_cabin;
}

static_assert(cabins_for(8) == 1, "8 people fit into one cabin");
static_assert(cabins_for(9) == 2, "9 people need two cabins");

int main() {
    constexpr int school_trip = cabins_for(30);
    std::cout << "a school trip of 30 needs " << school_trip << " cabins\n";
    return 0;
}
