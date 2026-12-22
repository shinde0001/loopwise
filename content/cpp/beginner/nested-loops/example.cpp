#include <iostream>

int main() {
    for (int hour = 8; hour <= 10; hour++) {
        for (int minute = 0; minute < 60; minute += 20) {
            std::cout << hour << ":";
            if (minute < 10) {
                std::cout << "0";
            }
            std::cout << minute << "  ";
        }
        std::cout << "\n";
    }
    return 0;
}
