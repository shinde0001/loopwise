#include <iostream>

int main() {
    int ride = 0;
    int bike = 0;
    int guests = 0;
    std::cin >> ride >> bike >> guests;

    std::cout << "Total: " << (ride + bike) * guests << "\n";
    return 0;
}
