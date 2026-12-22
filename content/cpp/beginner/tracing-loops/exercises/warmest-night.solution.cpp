#include <iostream>

int main() {
    int highest = 0;
    std::cin >> highest;

    int temp = 0;
    while (std::cin >> temp) {
        if (temp > highest) {
            highest = temp;
        }
    }
    std::cout << "Warmest: " << highest << "\n";
    return 0;
}
