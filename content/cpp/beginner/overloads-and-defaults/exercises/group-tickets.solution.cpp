#include <iostream>

int group_price(int guests, int each = 1800) {
    return guests * each;
}

int main() {
    int guests = 0;
    int special = 0;
    while (std::cin >> guests >> special) {
        if (special == 0) {
            std::cout << group_price(guests) << "\n";
        } else {
            std::cout << group_price(guests, special) << "\n";
        }
    }
    return 0;
}
