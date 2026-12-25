// file: wind.hpp
#pragma once

bool is_calm(int speed);
// file: wind.cpp
#include "wind.hpp"

bool is_calm(double speed) {
    return speed < 40;
}
// file: main.cpp
#include <iostream>
#include "wind.hpp"

int main() {
    if (is_calm(20)) {
        std::cout << "calm\n";
    }
    return 0;
}
