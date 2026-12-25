#include <iostream>

int price(int guests) {
    return guests * 30;
}

int price(int guests) {
    return guests * 42;
}

int main() {
    int guests = 0;
    std::cin >> guests;
    std::cout << "Valley: " << price(guests) << "\n";
    std::cout << "North: " << price(guests) << "\n";
    return 0;
}
