#include <iostream>

int price(int trip) {
    return 20 + trip * 5;
}

int main() {
    int trip = 0;
    while (std::cin >> trip) {
        std::cout << "Trip " << trip << ": " << price(trip) << "\n";
    }
    return 0;
}
