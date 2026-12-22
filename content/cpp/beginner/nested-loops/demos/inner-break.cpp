#include <iostream>

int main() {
    for (int car = 1; car <= 3; car++) {
        for (int door = 1; door <= 3; door++) {
            if (door == 2) {
                break;
            }
            std::cout << "Car " << car << ", door " << door << "\n";
        }
    }
    return 0;
}
