#include <iostream>

struct Cabin {
    int number = 0;
    int guests = 0;
};

int main() {
    Cabin c;
    std::cin >> c.number >> c.guests;
    std::cout << "Cabin " << c.number << ": " << c.guests << " guests\n";
    return 0;
}
