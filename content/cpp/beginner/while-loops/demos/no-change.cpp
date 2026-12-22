#include <iostream>

int main() {
    int waiting = 32;

    while (waiting > 0) {
        std::cout << "Car leaves, " << waiting << " still waiting\n";
    }
    return 0;
}
