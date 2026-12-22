#include <iostream>

int main() {
    int guests = 0;
    int load = 0;

    if (load / guests > 100 && guests > 0) {
        std::cout << "Heavy guests\n";
    }

    return 0;
}
