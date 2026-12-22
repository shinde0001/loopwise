#include <iostream>

void ring() {
    std::cout << "Ding\n";
}

int main() {
    std::cout << "Car 1\n";
    ring;
    std::cout << "Car 2\n";
    return 0;
}
