// file: report.hpp
#pragma once

const int wind_limit = 40;

void report(int wind);
// file: report.cpp
#include <iostream>
#include "report.hpp"

void report(int wind) {
    std::cout << "Wind " << wind;
    if (wind > wind_limit) {
        std::cout << ": stop\n";
    } else {
        std::cout << ": go\n";
    }
}
// file: main.cpp
#include "report.hpp"

int main() {
    report(35);
    report(45);
    return 0;
}
