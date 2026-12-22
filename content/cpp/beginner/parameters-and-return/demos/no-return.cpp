#include <iostream>

int ticket_price(int age) {
    if (age < 16) {
        return 900;
    }
}

int main() {
    std::cout << ticket_price(40) << "\n";
    return 0;
}
