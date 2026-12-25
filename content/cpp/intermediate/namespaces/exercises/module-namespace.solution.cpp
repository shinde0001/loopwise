// file: rope.hpp
#pragma once

namespace north {
    int load_kg(int cabins, int guests_each);
}
// file: rope.cpp
#include "rope.hpp"

namespace north {
    int load_kg(int cabins, int guests_each) {
        return cabins * (700 + guests_each * 80);
    }
}
// file: main.cpp
#include <iostream>
#include "rope.hpp"

int main() {
    int cabins = 0;
    int guests = 0;
    std::cin >> cabins >> guests;
    std::cout << north::load_kg(cabins, guests) << " kg\n";
    return 0;
}
