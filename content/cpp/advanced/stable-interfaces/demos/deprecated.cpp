#include <iostream>

[[deprecated("use price(trip, options) instead")]]
int old_price(int trip) {
    return 20 + trip * 5;
}

int main() {
    std::cout << old_price(4) << "\n";
    return 0;
}
