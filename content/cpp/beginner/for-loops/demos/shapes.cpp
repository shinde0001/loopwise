#include <iostream>

int main() {
    for (int minute = 0; minute < 60; minute += 15) {
        std::cout << minute << " ";
    }
    std::cout << "\n";

    for (int second = 5; second >= 1; second--) {
        std::cout << second << " ";
    }
    std::cout << "\n";
    return 0;
}
