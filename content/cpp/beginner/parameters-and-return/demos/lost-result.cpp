#include <iostream>

int with_bag(int price) {
    return price + 200;
}

int main() {
    int price = 1800;
    with_bag(price);
    std::cout << price << "\n";
    price = with_bag(price);
    std::cout << price << "\n";
    return 0;
}
