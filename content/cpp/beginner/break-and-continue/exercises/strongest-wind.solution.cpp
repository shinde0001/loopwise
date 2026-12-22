#include <iostream>

int main() {
    int wind = 0;
    int strongest = 0;
    bool measured = false;

    while (std::cin >> wind) {
        if (wind == 999) {
            break;
        }
        if (wind < 0) {
            continue;
        }
        measured = true;
        if (wind > strongest) {
            strongest = wind;
        }
    }

    if (measured) {
        std::cout << "Strongest: " << strongest << "\n";
    } else {
        std::cout << "No good reading\n";
    }
    return 0;
}
