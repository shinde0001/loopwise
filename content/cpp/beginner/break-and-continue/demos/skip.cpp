#include <iostream>

int main() {
    for (int car = 1; car <= 5; car++) {
        if (car == 3) {
            continue;
        }
        std::cout << "Car " << car << " is ready\n";
    }
    return 0;
}
