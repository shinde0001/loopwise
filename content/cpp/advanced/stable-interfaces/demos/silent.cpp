#include <iostream>

// Version 2: the price is now in cents.
int price(int trip) {
    return (20 + trip * 5) * 100;
}

int main() {
    int money = 50;
    if (price(4) <= money) {
        std::cout << "You can buy trip 4\n";
    } else {
        std::cout << "Not enough money for trip 4\n";
    }
    return 0;
}
