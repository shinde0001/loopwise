#include <iostream>

struct Cabin {
    int number = 0;
    int guests = 0;
    int seats = 8;
};

int main() {
    Cabin c;
    c.number = 4;
    c.guests = 2;
    c.guests -= 7;
    std::cout << "Cabin " << c.number << ": " << c.guests << " guests\n";
    return 0;
}
