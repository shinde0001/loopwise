#include <iostream>

int main() {
    int wind = 65;
    int speed = 10;

    if (wind >= 80) {
        speed = 0;
    } else if (wind >= 60) {
        speed = 5;
    } else {
        speed = 8;
    }

    std::cout << "Speed: " << speed << "\n";

    return 0;
}
