#include <iostream>

int main() {
    int age = 0;
    std::cin >> age;

    if (age < 6) {
        std::cout << "Free\n";
    } else if (age < 16) {
        std::cout << "Child: 900 cents\n";
    } else {
        std::cout << "Adult: 1800 cents\n";
    }

    return 0;
}
