#include <iostream>

int main() {
    int waiting = 24;
    int cars = 0;

    while (waiting > 0) {
        waiting -= 8;
        cars++;
    }
    std::cout << "Cars: " << cars << "\n";
    return 0;
}
