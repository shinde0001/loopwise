// file: wind.hpp
#pragma once

struct Wind {
    int speed = 0;
    int gust = 0;
};

bool is_calm(const Wind& w);
// file: wind.cpp
#include "wind.hpp"

bool is_calm(const Wind& w) {
    return w.speed < 40 && w.gust < 60;
}
// file: main.cpp
#include <iostream>
#include "wind.hpp"

int main() {
    Wind now = {35, 52};
    if (is_calm(now)) {
        std::cout << "The cable car may run\n";
    } else {
        std::cout << "Stop\n";
    }
    return 0;
}
