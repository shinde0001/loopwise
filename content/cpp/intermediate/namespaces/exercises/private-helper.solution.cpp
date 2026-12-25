// file: valley.cpp
namespace {
    int clamp(int value) {
        if (value < 0) {
            return 0;
        }
        return value;
    }
}

int valley_free(int seats, int guests) {
    return clamp(seats - guests);
}
// file: north.cpp
namespace {
    int clamp(int value) {
        if (value > 100) {
            return 100;
        }
        return value;
    }
}

int north_percent(int guests, int seats) {
    return clamp(guests * 100 / seats);
}
// file: main.cpp
#include <iostream>

int valley_free(int seats, int guests);
int north_percent(int guests, int seats);

int main() {
    int seats = 0;
    int guests = 0;
    while (std::cin >> seats >> guests) {
        std::cout << valley_free(seats, guests) << " free, " << north_percent(guests, seats) << "%\n";
    }
    return 0;
}
