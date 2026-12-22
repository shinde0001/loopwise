#include <iostream>

int main() {
    int car = 7;
    int other = 12;
    int& chosen = car;
    chosen = other;
    std::cout << car << " " << other << "\n";
    chosen = 20;
    std::cout << car << " " << other << "\n";
    return 0;
}
