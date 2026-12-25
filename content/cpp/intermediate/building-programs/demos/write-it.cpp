// file: rope.hpp
#pragma once

int rope_load(int cabins, int kg_each);
// file: rope.cpp
#include "rope.hpp"

int rope_load(int cabins, int kg_each) {
    return cabins * kg_each;
}
// file: main.cpp
#include <iostream>
#include "rope.hpp"

int main() {
    std::cout << rope_load(12, 700) << " kg\n";
    return 0;
}
