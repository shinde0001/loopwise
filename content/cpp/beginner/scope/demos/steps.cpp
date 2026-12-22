#include <iostream>

int add_guests(int total, int guests) {
    total = total + guests;
    return total;
}

int main() {
    int total = 0;
    add_guests(total, 12);
    total = add_guests(total, 20);
    std::cout << total << "\n";
    return 0;
}
