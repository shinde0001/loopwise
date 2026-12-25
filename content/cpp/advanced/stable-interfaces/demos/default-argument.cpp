// file: main.cpp
#include <iostream>
#include "price.hpp"

int main() {
    std::cout << "Old call: " << price(4) << "\n";
    std::cout << "New call: " << price(4, 6) << "\n";
    return 0;
}
// file: price.hpp
#pragma once

int price(int trip, int season = 0);
// file: price.cpp
#include "price.hpp"

int price(int trip, int season) {
    return 20 + trip * 5 + season;
}
