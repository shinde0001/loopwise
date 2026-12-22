#include <iostream>

void print_line() {
    std::cout << "----------------\n";
}

void print_safety() {
    print_line();
    std::cout << "Keep doors shut\n";
    print_line();
}

int main() {
    std::cout << "Good morning\n";
    print_safety();
    std::cout << "First car: 8:00\n";
    print_safety();
    return 0;
}
