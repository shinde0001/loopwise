#include <iostream>

int main() {
    int door = 1;

    for (int car = 1; car <= 3; car++) {
        while (door <= 2) {
            std::cout << "Car " << car << ", door " << door << "\n";
            door++;
        }
    }
    return 0;
}
