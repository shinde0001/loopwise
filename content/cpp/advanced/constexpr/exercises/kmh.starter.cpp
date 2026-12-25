#include <iostream>

int main() {
    int ms = 0;
    while (std::cin >> ms) {
        std::cout << ms << " m/s = " << ms * 36 / 10 << " km/h\n";
    }
    return 0;
}
