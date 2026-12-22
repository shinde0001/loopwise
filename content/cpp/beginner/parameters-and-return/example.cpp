#include <iostream>

int ticket_price(int age) {
    if (age < 6) {
        return 0;
    }
    if (age < 16) {
        return 900;
    }
    return 1800;
}

int main() {
    int price = ticket_price(12);
    std::cout << "Child: " << price << "\n";
    std::cout << "Two adults: " << 2 * ticket_price(40) << "\n";
    return 0;
}
