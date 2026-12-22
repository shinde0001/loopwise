#include <iostream>

struct Cabin {
    int number;
    int guests;
};

int main() {
    Cabin c;
    c.number = 4;
    std::cout << c.guests << "\n";
    return 0;
}
