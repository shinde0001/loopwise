#include <iostream>

int group_price(int guests, int each = 1800, int bags = 0) {
    return guests * each + bags * 200;
}

int main() {
    std::cout << group_price(2) << "\n";
    std::cout << group_price(2, 900) << "\n";
    std::cout << group_price(2, 900, 3) << "\n";
    return 0;
}
