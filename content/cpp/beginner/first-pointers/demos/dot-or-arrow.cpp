#include <iostream>

struct Cabin {
    int guests = 0;
};

int main() {
    Cabin c;
    Cabin* p = &c;
    p.guests = 3;
    std::cout << c.guests << "\n";
    return 0;
}
