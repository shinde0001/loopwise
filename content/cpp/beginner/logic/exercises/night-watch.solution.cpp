#include <iostream>

int main() {
    int hour = 0;
    int guests = 0;
    std::cin >> hour >> guests;

    bool night = hour >= 22 || hour < 5;

    if (night) {
        std::cout << "Night\n";
    } else {
        std::cout << "Day\n";
    }

    if (night && guests > 0) {
        std::cout << "Someone is still here\n";
    }

    return 0;
}
