#include <iostream>

int main() {
    int wind = 0;
    std::cout << "Wind in km/h: ";
    std::cin >> wind;

    if (wind > 60) {
        std::cout << "Stop\n";
    } else {
        std::cout << "Normal speed\n";
    }

    return 0;
}
