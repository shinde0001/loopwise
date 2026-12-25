#include <iostream>

[[nodiscard]] bool book(int seats) {
    return seats <= 8;
}

int main() {
    book(12);
    std::cout << "Booked, maybe\n";
    return 0;
}
