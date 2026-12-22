#include <iostream>
#include <string>

struct Cabin {
    int number = 0;
    // Two more members: guests (a whole number)
    // and doorClosed (true or false).
};

int main() {
    Cabin c;
    c.number = 7;
    // Give the other members values, and show all three.
    std::cout << "Cabin " << c.number << "\n";
    return 0;
}
