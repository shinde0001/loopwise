// file: load.hpp
#pragma once

int free_seats(int seats, int guests);
// file: load.cpp
#include "load.hpp"

// The body of free_seats is missing here.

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
