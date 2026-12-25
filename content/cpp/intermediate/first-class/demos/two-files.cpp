// file: cabin.hpp
#pragma once

class Cabin {
public:
    bool board(int count);
    int guests();

private:
    int guests_ = 0;
    int seats_ = 8;
};
// file: cabin.cpp
#include "cabin.hpp"

bool Cabin::board(int count) {
    if (count < 1 || guests_ + count > seats_) {
        return false;
    }
    guests_ += count;
    return true;
}

int Cabin::guests() {
    return guests_;
}
// file: main.cpp
#include <iostream>
#include "cabin.hpp"

int main() {
    Cabin c;
    c.board(5);
    c.board(5);
    std::cout << c.guests() << " guests\n";
    return 0;
}
