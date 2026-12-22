#include <iostream>

int main() {
    int wind = 72;

    if (wind >= 80) {
        std::cout << "Stop the cable car\n";
    } else if (wind >= 60) {
        std::cout << "Drive slowly\n";
    } else {
        std::cout << "Normal speed\n";
    }

    std::cout << "Measure again in 10 minutes\n";

    return 0;
}
