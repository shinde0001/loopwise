// file: waiting.hpp
#pragma once

int waiting_minutes(int guests);
// file: waiting.cpp
#include "waiting.hpp"

int waiting_minutes(int guests) {
    return guests / 40 * 5;
}
// file: main.cpp
#include <iostream>
#include "waiting.hpp"

int main() {
    int guests = 0;
    while (std::cin >> guests) {
        std::cout << waiting_minutes(guests) << " min\n";
    }
    return 0;
}
