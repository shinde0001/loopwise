// file: load.hpp
#pragma once

int free_seats(int seats, int guests);
// file: load.cpp
#include "load.hpp"

int free_seats(int seats, int guests) {
    if (guests > seats) {
        return 0;
    }
    return seats - guests;
}
// file: main.cpp
#include <iostream>
#include "load.hpp"

int main() {
    int seats = 0;
    int guests = 0;
    std::cin >> seats >> guests;
    std::cout << free_seats(seats, guests) << " free\n";
    return 0;
}
