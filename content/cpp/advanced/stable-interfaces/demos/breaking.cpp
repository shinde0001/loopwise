// file: main.cpp
#include <iostream>
#include "price.hpp"

int main() {
    std::cout << "Trip 4: " << price(4) << "\n";
    return 0;
}
// file: price.hpp
#pragma once

int price(int trip, int season);
// file: price.cpp
#include "price.hpp"

int price(int trip, int season) {
    return 20 + trip * 5 + season;
}
