// file: fee_test.cpp
#include <cassert>
#include <iostream>
#include "fee.hpp"

int main() {
    assert(fee(5, false) == 0);
    assert(fee(6, false) == 10);
    assert(fee(15, true) == 10);
    assert(fee(16, false) == 20);
    assert(fee(16, true) == 15);
    std::cout << "fee: 5 checks passed\n";
    return 0;
}
// file: fee.hpp
#pragma once

int fee(int age, bool evening);
// file: fee.cpp
#include <stdexcept>
#include "fee.hpp"

int fee(int age, bool evening) {
    if (age < 0) {
        throw std::invalid_argument("age below 0");
    }
    if (age < 6) {
        return 0;
    }
    if (age < 16) {
        return 10;
    }
    if (evening) {
        return 15;
    }
    return 20;
}
