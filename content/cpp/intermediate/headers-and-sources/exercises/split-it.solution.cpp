// file: reading.hpp
#pragma once
#include <string>

struct Reading {
    std::string station;
    int speed = 0;
};

std::string advice(const Reading& r);
// file: reading.cpp
#include "reading.hpp"

std::string advice(const Reading& r) {
    if (r.speed >= 60) {
        return "stop";
    }
    if (r.speed >= 40) {
        return "slow";
    }
    return "normal";
}
// file: main.cpp
#include <iostream>
#include "reading.hpp"

int main() {
    Reading r;
    while (std::cin >> r.station >> r.speed) {
        std::cout << r.station << ": " << advice(r) << "\n";
    }
    return 0;
}
