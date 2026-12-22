#include <iostream>

int car_load(int guests) {
    return 500 + guests * 80;
}

int main() {
    int guests = 0;
    std::cin >> guests;
    std::cout << "Load: " << car_load(guests) << "\n";
    return 0;
}
