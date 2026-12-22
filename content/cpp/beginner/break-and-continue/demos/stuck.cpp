#include <iostream>

int main() {
    int car = 1;

    while (car <= 5) {
        if (car == 3) {
            continue;
        }
        std::cout << "Car " << car << " is ready\n";
        car++;
    }
    return 0;
}
