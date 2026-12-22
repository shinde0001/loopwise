#include <iostream>

int main() {
    std::cout << "8 o'clock:";
    for (int minute = 0; minute < 60; minute += 20) {
        std::cout << " " << minute;
    }
    std::cout << "\n";

    std::cout << "9 o'clock:";
    for (int minute = 0; minute < 60; minute += 20) {
        std::cout << " " << minute;
    }
    std::cout << "\n";

    std::cout << "10 o'clock:";
    for (int minute = 0; minute < 60; minute += 20) {
        std::cout << " " << minute;
    }
    std::cout << "\n";
    return 0;
}
