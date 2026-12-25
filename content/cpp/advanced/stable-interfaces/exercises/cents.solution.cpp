#include <iostream>

int price_in_cents(int trip) {
    return 2000 + trip * 500 + (trip > 5 ? 50 : 0);
}

int price(int trip) {
    return price_in_cents(trip) / 100;
}

int main() {
    int trip = 0;
    while (std::cin >> trip) {
        std::cout << "Trip " << trip << ": " << price(trip) << " (" << price_in_cents(trip) << " cents)\n";
    }
    return 0;
}
