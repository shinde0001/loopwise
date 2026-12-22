#include <iostream>

struct Cabin {
    int number = 0;
}

int main() {
    Cabin c;
    c.number = 4;
    std::cout << c.number << "\n";
    return 0;
}
