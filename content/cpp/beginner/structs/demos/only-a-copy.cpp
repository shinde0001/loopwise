#include <iostream>

struct Cabin {
    int number = 0;
    int guests = 0;
};

void board(Cabin c) {
    c.guests = c.guests + 1;
}

int main() {
    Cabin c{4, 10};
    board(c);
    std::cout << c.guests << "\n";
    return 0;
}
