#include <algorithm>
#include <iostream>

int main() {
    int waiting = 30;
    int cars = 0;

    while (waiting > 0) {
        int guests = std::min(8, waiting);
        waiting -= guests;
        cars++;
        std::cout << "Car " << cars << ": " << guests << " guests, " << waiting << " still waiting\n";
    }

    std::cout << "Everybody is on the way up\n";
    return 0;
}
