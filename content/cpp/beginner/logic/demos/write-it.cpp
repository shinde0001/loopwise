#include <iostream>

int main() {
    int hour = 0;
    int wind = 0;
    std::cin >> hour >> wind;

    if (hour >= 8) {
        std::cout << "Open\n";
    } else {
        std::cout << "Closed\n";
    }

    return 0;
}
