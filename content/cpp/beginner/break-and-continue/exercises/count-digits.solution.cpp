#include <iostream>

int main() {
    int number = 0;
    std::cin >> number;

    int digits = 0;
    do {
        number /= 10;
        digits++;
    } while (number > 0);

    std::cout << "Digits: " << digits << "\n";
    return 0;
}
