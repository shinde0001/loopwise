#include <iostream>

void add_guests(int guests) {
    int total = 0;
    total = total + guests;
    std::cout << "Total so far: " << total << "\n";
}

int main() {
    int total = 0;
    add_guests(12);
    add_guests(20);
    std::cout << "Guests today: " << total << "\n";
    return 0;
}
