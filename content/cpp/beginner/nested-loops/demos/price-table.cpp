#include <iomanip>
#include <iostream>

int main() {
    for (int adults = 1; adults <= 3; adults++) {
        for (int children = 0; children <= 4; children++) {
            int price = adults * 12 + children * 5;
            std::cout << std::setw(5) << price;
        }
        std::cout << "\n";
    }
    return 0;
}
