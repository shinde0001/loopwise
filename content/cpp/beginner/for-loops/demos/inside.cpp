#include <iostream>

int main() {
    int guests = 0;
    for (int car = 1; car <= 3; car++) {
        guests += 8;
    }
    std::cout << "Guests: " << guests << "\n";
    return 0;
}
