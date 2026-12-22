#include <iostream>

int main() {
    int waiting = 32;

    while (waiting > 0) {
        waiting -= 8;
        std::cout << "Car leaves, " << waiting << " still waiting\n";
    }
    std::cout << "The platform is empty\n";
    return 0;
}
