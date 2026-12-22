#include <iostream>

int main() {
    int temp = 0;
    int highest = 0;

    while (std::cin >> temp) {
        if (temp > highest) {
            highest = temp;
        }
    }
    std::cout << "Warmest: " << highest << "\n";
    return 0;
}
