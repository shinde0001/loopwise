#include <iostream>

int main() {
    int guests = 0;
    int load = 0;

    bool heavy = guests > 0 && load / guests > 100;

    guests = 20;
    load = 2200;
    heavy = guests > 0 && load / guests > 100;

    std::cout << heavy << "\n";

    return 0;
}
