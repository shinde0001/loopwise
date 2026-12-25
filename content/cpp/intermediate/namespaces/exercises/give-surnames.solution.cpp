#include <iostream>

namespace valley {
    int price(int guests) {
        return guests * 30;
    }
}

namespace north {
    int price(int guests) {
        return guests * 42;
    }
}

int main() {
    int guests = 0;
    std::cin >> guests;
    std::cout << "Valley: " << valley::price(guests) << "\n";
    std::cout << "North: " << north::price(guests) << "\n";
    return 0;
}
