// file: wind.hpp
struct Wind {
    int speed = 0;
};
// file: station.hpp
#pragma once
#include "wind.hpp"

struct Station {
    int number = 1;
    Wind wind;
};
// file: main.cpp
#include <iostream>
#include "wind.hpp"
#include "station.hpp"

int main() {
    Station s;
    std::cout << s.number << "\n";
    return 0;
}
