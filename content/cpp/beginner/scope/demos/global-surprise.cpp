#include <iostream>

int wind = 20;

bool is_safe() {
    wind = wind + 10;
    return wind < 60;
}

int main() {
    if (is_safe()) {
        std::cout << "Car 1 leaves\n";
    }
    if (is_safe()) {
        std::cout << "Car 2 leaves\n";
    }
    std::cout << "Wind: " << wind << "\n";
    return 0;
}
