#include <iostream>

int main() {
    int waiting = 32;

    waiting -= 8;
    std::cout << "Car leaves, " << waiting << " still waiting\n";
    waiting -= 8;
    std::cout << "Car leaves, " << waiting << " still waiting\n";
    waiting -= 8;
    std::cout << "Car leaves, " << waiting << " still waiting\n";
    waiting -= 8;
    std::cout << "Car leaves, " << waiting << " still waiting\n";
    return 0;
}
