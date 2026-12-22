#include <iostream>

int main() {
    int kg = 0;
    int heavy = 0;

    while (std::cin >> kg) {
        if (kg > 100) {
            heavy = 1;
        }
    }
    std::cout << "Heavy crates: " << heavy << "\n";
    return 0;
}
