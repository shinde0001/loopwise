// file: wind.hpp
#pragma once

bool is_calm(int speed) {
    return speed < 40;
}
// file: report.cpp
#include <iostream>
#include "wind.hpp"

void report(int speed) {
    if (is_calm(speed)) {
        std::cout << "calm\n";
    }
}
// file: main.cpp
#include "wind.hpp"

void report(int speed);

int main() {
    if (is_calm(20)) {
        report(20);
    }
    return 0;
}
