// file: load.hpp
#pragma once

const int max_load = 2800;

bool is_too_heavy(int kg);
// file: load.cpp
#include "load.hpp"

bool is_too_heavy(int kg) {
    return kg > max_load;
}
// file: main.cpp
#include <iostream>
#include "load.hpp"

int main() {
    int kg = 2900;
    if (is_too_heavy(kg)) {
        std::cout << kg - max_load << " kg too much\n";
    }
    return 0;
}
