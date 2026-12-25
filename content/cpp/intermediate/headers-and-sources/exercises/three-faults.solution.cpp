// file: cabin.hpp
#pragma once

struct Cabin {
    int number = 0;
    int guests = 0;
};

int weight_of(const Cabin& c);
// file: cabin.cpp
#include "cabin.hpp"

int weight_of(const Cabin& c) {
    return c.guests * 80;
}
// file: line.hpp
#pragma once
#include <vector>
#include "cabin.hpp"

int total_weight(const std::vector<Cabin>& cabins);
// file: line.cpp
#include "line.hpp"

int total_weight(const std::vector<Cabin>& cabins) {
    int total = 0;
    for (const Cabin& c : cabins) {
        total += weight_of(c);
    }
    return total;
}
// file: main.cpp
#include <iostream>
#include <vector>
#include "cabin.hpp"
#include "line.hpp"

int main() {
    std::vector<Cabin> cabins;
    Cabin c;
    while (std::cin >> c.number >> c.guests) {
        std::cout << c.number << ": " << weight_of(c) << " kg\n";
        cabins.push_back(c);
    }
    std::cout << "Rope: " << total_weight(cabins) << " kg\n";
    return 0;
}
